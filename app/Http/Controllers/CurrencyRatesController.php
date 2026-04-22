<?php

namespace App\Http\Controllers;

use App\Models\CurrencyRates;
use App\Models\CurrencyRatesHistory;
use App\Models\Category;
use App\Models\Location;
use App\Models\SystemSetting;

use Illuminate\Http\Request;
use App\Services\XESyncService;

use Illuminate\Support\Facades\DB; //FOR RAW SQL

class CurrencyRatesController extends Controller
{
    /**
     * GET RATES
     */
    public function getCurrencyRate(Request $request){
        $currencyId = $request->query('currencyId');

        $rates = DB::table('currency_rates')
            ->where('branch_id', auth()->user()->location_id)
            ->where('currency_id', $currencyId)
            ->orderByDesc('created_at')
            ->first();        

        if ($rates) {
            return response()->json([
                'rateExchange' => $rates->rate_exchange,  // exchange rate
                'rateConversion' => $rates->rate_conversion,  // conversion rate
                'mathType' => (int) $rates->math_type,
            ]);
        }

        return response()->json([
            'rateExchange' => null,
            'rateConversion' => null,
            'mathType' => null,
        ]);        
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {   
        $branchId  = $request->query('branch_id');

        $query = CurrencyRates::query();
        if(!is_null($branchId) && $branchId !== ''){
            $query->where('currency_rates.branch_id', $branchId );           
        }

        $query->join('categories', 'currency_rates.currency_id', '=', 'categories.id')
            ->join('locations', 'currency_rates.branch_id', '=', 'locations.id')
            // ->where('currency_rates.active', true)
            ->whereNull('currency_rates.deleted_at')
            ->where('categories.category','CURRENCY')
            ->orderBy('currency_rates.active', 'desc')
            ->orderBy('categories.code')
            ->select([
            'currency_rates.*',
            'categories.code as code',
            'categories.name as name', 
        ]);

        $currencyRates = $query->get();

        return response()->json([
            'data' => $currencyRates
        ]);       
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'currency_ids' => ['nullable', 'array'],
            'currency_ids.*' => ['integer'],
        ]);

        DB::transaction(function () use ($data) {

            //Deactivate all existing currency rates first
            DB::table('currency_rates')->update([
                'active' => false,
                'updated_at' => now(),
            ]);

            $branches = Location::where('active', true)
                ->whereNull('deleted_at')
                ->get();

            $currencyIds = $data['currency_ids'];
            $rows = [];
            $timestamp = now();

            foreach ($branches as $branch) {
                foreach ($currencyIds as $currencyId) {

                    $xe_rate = Category::query()
                    ->where('category', 'CURRENCY')
                    ->where('id', $currencyId)
                    ->value('description');  // Get the description field

                    $rateX = is_numeric($xe_rate) ? (float)$xe_rate : 0;

                    // Set math_type based on the description value
                    $mathType = ($xe_rate && (float)$xe_rate >= 1) ? 1 : 0;

                    $rows[] = [
                        'currency_id' => $currencyId,
                        'branch_id'   => $branch->id,
                        'rate_xe'     => $rateX,
                        'active'      => true,
                        'math_type'   => $mathType,
                    ];
                }
            }

            CurrencyRates::upsert(
                $rows,
                ['branch_id', 'currency_id'],
                ['active', 'math_type'] 
            );
        });

        return response()->json([
            'message' => 'Currencies saved successfully',
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(string $id, Request $request)
    {
        // Validate the incoming data (optional but recommended)
        $validatedData = $request->validate([
            'branch_id' => 'required|exists:locations,id',
            'currencies' => 'required|array',
            'currencies.*.id' => 'required|exists:currency_rates,id',
            'currencies.*.currency_id' => [
                'required',
                'exists:categories,id',  // Check if currency_id exists in the categories table
                function ($attribute, $value, $fail) {
                    // Check that the currency_id exists and is of category "CURRENCY"
                    $currency = \DB::table('categories')->where('id', $value)->where('category', 'CURRENCY')->first();
                    if (!$currency) {
                        $fail('The selected currency_id is invalid or does not belong to category "CURRENCY".');
                    }
                },
            ],           
            'currencies.*.markup_type' => 'required|boolean',
            'currencies.*.markup_value' => 'required|numeric',
            'currencies.*.rate_xe' => 'required|numeric',
            'currencies.*.rate_calc' => 'required|numeric',
            'currencies.*.rate' => 'required|numeric',
            'currencies.*.rate_exchange' => 'nullable|numeric',
            'currencies.*.rate_conversion' => 'nullable|numeric',            
        ]);

        DB::beginTransaction();

        try {
            $branchId = $id;
            $currencies = $validatedData['currencies'];

            // Update the fields
            foreach ($currencies as $currencyData) {
                $currency = CurrencyRates::where('currency_id', $currencyData['currency_id'])
                                     ->where('branch_id', $branchId)
                                     ->first();

                if ($currency) {
                    $currency->rate_xe = $currencyData['rate_xe'];
                    $currency->rate_calc = $currencyData['rate_calc'];
                    $currency->markup_value = $currencyData['markup_value'];
                    $currency->markup_type = $currencyData['markup_type'];
                    $currency->rate = $currencyData['rate'];
                    $currency->rate_exchange = $currencyData['rate_exchange'] ?? null;
                    $currency->rate_conversion = $currencyData['rate_conversion'] ?? null;                    
                    $currency->save(); // Save the updated currency record
                }else{
                    return response()->json([
                        'error' => 'Currency not found or does not belong to the provided branch.',
                    ], 404);                    
                }
            }

            DB::commit();

            return response()->json([
                'type' => 'success',
                'data' => $currencies, // Return the updated currencies data
                'message' => 'Currency rates updated successfully.',
            ], 200);

        } catch (\Exception $e) {
            // Handle errors
            DB::rollback();

            return response()->json([
                'error' => 'Error updating currency rate.',
                'message' => $e->getMessage()
            ], 500);
        }
                

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }


    public function getHistory(Request $request){
        $branchId = $request->query('branch_id');
        $date = $request->query('date');
        
        // USING RAW SQL
        // $sql = "
        //     SELECT *
        //     FROM currency_rates_history
        // ";

        // $currencyRatesHistory = DB::select($sql);

        //USING FORMATTED SQL
        $query = CurrencyRatesHistory::query();

        $query->join('categories', 'currency_rates_history.currency_id', '=', 'categories.id')
            ->join('locations', 'currency_rates_history.branch_id', '=', 'locations.id')
            ->where('currency_rates_history.branch_id', $branchId)
            ->whereDate('rate_date', $date)
            ->where('currency_rates_history.active', true)
            ->whereNull('currency_rates_history.deleted_at')
            ->where('categories.category','CURRENCY')
            ->orderBy('categories.code');

        $currencyRatesHistory = $query->get();
        
        return response()->json([
            'data' => $currencyRatesHistory
        ]);     

    }


    public function syncCurrencyRates(Request $request, XESyncService $xe){
        $data = $request->validate([
        'branch_id' => ['nullable', 'integer', 'exists:locations,id'],
        ]);    
        
        //update latest rate from XE again
        $xeResult = $xe->syncCurrencyRates();

        $branchId = $data['branch_id'] ?? null;

        DB::transaction(function () use ($branchId) {

            $bindings = [];
            $where = ' WHERE 1=1 ';

            if ($branchId !== null) {
                $where .= ' AND cr.branch_id = :branch_id ';
                $bindings['branch_id'] = (int) $branchId;
            }

            // 2a) Fill xe_rate from categories.description
            DB::statement("
                UPDATE currency_rates cr
                JOIN categories c
                ON c.id = cr.currency_id
                AND c.category = 'CURRENCY'
                AND c.is_true = 1
                AND c.deleted_at IS NULL
                SET cr.rate_xe = CAST(c.description AS DECIMAL(18,8)),
                    cr.updated_at = NOW()
                {$where}
            ", $bindings);

            // 2b) Recalculate rate_calc and rate
            DB::statement("
                UPDATE currency_rates cr
                SET
                cr.rate_calc =
                    CASE
                    WHEN cr.markup_type = 1
                        THEN (cr.rate_xe + (cr.rate_xe * cr.markup_value / 100))
                    ELSE (cr.rate_xe + cr.markup_value)
                    END,
                cr.updated_at = NOW()
                {$where}
            ", $bindings);
        });

        SystemSetting::query()->updateOrInsert(
            ['category' => 'API_XE', 'sub_category' => 'SYNC_TIME'],
            ['value' => now()->format('Y-m-d H:i:s'), 'updated_at' => now()]
        );        

        return response()->json([
            'ok' => true,
            'message' => 'XE rates synced and applied successfully',
            'branch_id' => $branchId,
            'xe' => $xeResult,
        ]);        
            
    }


    public function getSyncTime()
    {
        $syncTime = SystemSetting::where('category', 'API_XE')
                                ->where('sub_category', 'SYNC_TIME')
                                ->value('updated_at');

        return response()->json(['value' => $syncTime]);
    }  
    
    public function getRateMargin()
    {
        $rateMargin = SystemSetting::where('category', 'SYSTEM_CONFIG')
                                ->where('sub_category', 'RATE_MARGIN')
                                ->value('value');

        return response()->json(['value' => $rateMargin]);
    }    

}
