<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests\StockListRequest;
use App\Http\Requests\StockCreateRequest;
use App\Http\Requests\StockEditRequest;
use App\Http\Resources\StockResource;

use App\Exports\StockExport;

use App\Models\Stocks;
use App\Models\Category;
use App\Models\SystemSetting;

use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;


class StockController extends Controller
{
    /** 
     * SUMMARY ALL STOCK TO BASE
     * **/
    public function summaryOpenStock(Request $request)
    {
        $baseCurrencyCode = SystemSetting::where('category', 'BASE_CURRENCY')
            ->value('value') ?? 'SGD';

        $agent   = $request->query('agent');
        $buyCurr = $request->query('currency');

        $query = Stocks::query()
            ->join('categories as cat', 'stocks.buy_curr', '=', 'cat.id')
            ->where('stocks.status', 1)
            ->where('cat.category', 'CURRENCY');

        $query->when($agent && $agent !== 'all', function ($q) use ($agent) {
            $q->where('stocks.agent_id', (int) $agent);
        });

        $query->when($buyCurr && $buyCurr !== 'all', function ($q) use ($buyCurr) {
            $q->where('stocks.buy_curr', (int) $buyCurr);
        });

        $total = $query
        ->selectRaw('
            SUM(
                stocks.balance /
                COALESCE(CAST(cat.description AS DECIMAL(20,10)),0)
            ) as total
        ')
        ->value('total');
                    
        return response()->json([
            'base_currency' => $baseCurrencyCode,
            'total_stock' => (float) ($total ?? 0),
        ], 200);                    
    }

    /**
     * Display a listing of the resource.
     */
    public function index(StockListRequest $request)
    {   
        $itemsPerPage = $request->validated()['itemsPerPage'] ?? 50;
        $currentPage  = $request->validated()['currentPage'] ?? 1;

        $search  = trim((string) ($request->validated()['search'] ?? ''));
        $status  = $request->validated()['status'] ?? null;
        $agent   = $request->validated()['agent'] ?? null;
        $buyCurr = $request->validated()['currency'] ?? null;

        $sellCurrency = $request->validated()['sell_currency'] ?? null;
        $buyCurrency  = $request->validated()['buy_currency'] ?? null;

        $query = Stocks::query()
            ->leftJoin('categories as curr', 'curr.id', '=', 'stocks.buy_curr')
            ->leftJoin('categories as sell_curr', 'sell_curr.id', '=', 'stocks.sell_curr')
            ->leftJoin('corporate_customers as agent', 'agent.id', '=', 'stocks.agent_id')
            ->select(
                'stocks.*',
                'curr.code as buy_currency_code',
                'agent.agent_code as agent_code',
                'sell_curr.code as sell_currency_code'
        );

        $balanceFilter = $request->validated()['with_balance'] ?? null;
        if ((int)$balanceFilter == 1) {
            $query->where('stocks.status', 1)
                ->where('stocks.balance', '>', 0);

            if ($sellCurrency) {
                $query->where('stocks.sell_curr', (int) $sellCurrency);
            }
            if ($buyCurrency) {
                $query->where('stocks.buy_curr', (int) $buyCurrency);
            }            
        }        

        // ===== FILTERS =====
        if ($status !== null && $status !== 'all') {
            $query->where('stocks.status', (int) $status);
        }
        if ($agent) {
            $query->where('agent_id', (int) $agent);
        }
        if ($buyCurr) {
            $query->where('stocks.buy_curr', (int) $buyCurr);
        } 

        $query->where(function ($q) {
            $q->whereNull('curr.id')->orWhere('curr.category', 'CURRENCY');
        });
                
        // ===== SEARCH =====
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('stocks.stock_code', 'LIKE', "%{$search}%")

                    // agent search
                    // ->orWhere('a.code', 'LIKE', "%{$search}%")
                    // ->orWhere('a.name', 'LIKE', "%{$search}%")

                    // buy currency search (by code/name)
                    ->orWhere('agent.agent_code', 'LIKE', "%{$search}%")
                    ->orWhere('curr.code', 'LIKE', "%{$search}%")
                    ->orWhere('curr.name', 'LIKE', "%{$search}%")
                    ;
            });
        }

        // ===== ORDER =====
        if ((int)$balanceFilter == 1) {
            $query->orderByDesc('stocks.rate_conversion');           
        }  

        $query
            ->orderBy('stocks.status')
            ->orderByDesc('stocks.id');

                    
        // ===== PAGINATION =====
        $stocks = $query->with('agent')->paginate($itemsPerPage, ['*'], 'page', $currentPage);
                
        return StockResource::collection($stocks);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StockCreateRequest $request)
    {   
        $data = $request->validated();

        $stockCode = $this->generateStockCode(
            $data['buy_currency_id'],
            $data['agent_id'],
            $data['agent_code'],
            $data['date'],
            $data['rate_conversion']
        );

        $display_rate = (float) $data['buy_rate'];
        if ($display_rate < 1){
            $display_rate = 1 / $display_rate;
            $display_rate = (int) round($display_rate * 10000);
        }
        
        $stock = Stocks::create([
            'purchased_date' => $data['date'], 
            'stock_code' => $stockCode,
            'agent_id' => $data['agent_id'],
            'sell_curr' => $data['sell_currency_id'],
            'sell_amount' => $data['sell_amount'],
            'sell_rate' => $data['sell_rate'],
            'buy_curr' => $data['buy_currency_id'],
            'buy_amount' => $data['buy_amount'],
            'buy_rate' => $data['buy_rate'],
            'rate_exchange' => $data['rate_exchange'],
            'rate_conversion' => $data['rate_conversion'],
            'display_rate' => $display_rate,
            'balance' => $data['buy_amount'],
            'status' => $data['status'],
            'created_by' => auth()->id(),
        ]);

        return response()->json($stock, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Stocks $stock)
    {
     return response()->json(
        $stock->load(['agent', 'currency'])
    );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StockEditRequest $request, Stocks $stock)
    {
        $data = $request->validated();

        return DB::transaction(function () use ($data, $stock) {

            // LOCK the row
            $stock = Stocks::where('id', $stock->id)
                ->lockForUpdate()
                ->first();

            // Closed stock cannot change
            if ($stock->status == 2) {
                return response()->json(['message' => 'CLOSED stock cannot be edited anymore.'], 400);
            }

            // Prevent update if utilized
            if ((float)$stock->buy_amount !== (float)$stock->balance) {
                return response()->json(['message' => 'Stock already utilized/used up.'], 400);
            }

            $stock->update([
                'status' => (int) $data['status'],
                'updated_by' => auth()->id(),
            ]);

            return response()->json([
            'message' => 'Stock status updated successfully.',
            'data' => new StockResource($stock)
            ], 200);
        });      
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Stocks $stock)
    {
        if ((float)$stock->buy_amount !== (float)$stock->balance) {
            return response()->json([
                'message' => 'Used stock cannot be deleted.'
            ], 400);
        }

        $stock->update([
        'updated_by' => auth()->id(),
        ]);
        $stock->delete();

        return response()->json([
            'message' => 'Stock deleted successfully.'
        ], 200);
    }

    private function generateStockCode($currencyId, $agentId, $agentCode, $date, $rateConversion){
        //get currency buy code
        $currency = Category::find($currencyId);
        $currencyCode = $currency?->code ?? $currencyId;

        $agentCode = strtoupper(str_replace(' ', '', $agentCode));

        $dateFormatted = date('Ymd', strtotime($date));
        
        // Count same day + currency + agent
        $count = Stocks::whereDate('purchased_date', $date)
            ->where('buy_curr', $currencyId)
            ->where('agent_id', $agentId)
            ->count();
        
        $sequence = str_pad($count + 1, 2, '0', STR_PAD_LEFT);
        // if ($rate < 1){
        //     $rate = 1 / $rate;
        // }

        // $rateFormatted = (int) round($rate * 10000);
        // $rateFormatted = $rate;
        $rateFormatted = $this->formatRateForLot($rateConversion);

        return "{$currencyCode}-{$agentCode}-{$dateFormatted}-{$sequence}@{$rateFormatted}";
    }

    private function formatRateForLot($rateConversion)
    {
        if (!$rateConversion || $rateConversion <= 0) {
            return '0';
        }

        // match frontend logic
        if ($rateConversion < 1) {
            return number_format($rateConversion, 6, '.', '');
        }

        return (string) round($rateConversion);
    }

    public function exportExcel()
    {
        return Excel::download(
            new StockExport,
            'Stocks.xlsx'
        );
    }

}
