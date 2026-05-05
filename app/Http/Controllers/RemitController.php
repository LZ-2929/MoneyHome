<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\RemitCreateRequest;
use App\Http\Resources\RemitResource;

use App\Models\Remits;
use App\Models\RemitsPayment;

use App\Models\SystemSetting;
use App\Models\Category;
use App\Models\ServiceCharges;
use App\Models\Screening;

use App\Services\RunningNumberService;
use App\Jobs\RunScreeningJob;

use Carbon\Carbon;

use Illuminate\Support\Facades\DB;

class RemitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $perPage = (int) $request->get('per_page', 100);
        $posted  = (int) $request->get('posted', 0);

        $keyword     = trim((string) $request->get('keyword', ''));
        $currency    = $request->get('currency');
        $amount      = trim((string) $request->get('amount', ''));
        $serviceType = $request->get('service_type');
        $screening   = $request->get('screening');
        $user        = trim((string) $request->get('user', ''));
        $fromDate    = $request->get('from_date');
        $toDate      = $request->get('to_date');

        $query = DB::table('remits as r')
            ->leftJoin('users as u', 'r.created_by', '=', 'u.id')
            ->leftJoin('users as ua', 'r.updated_by', '=', 'ua.id')
            ->leftJoin('users as up', 'r.payment_received_by', '=', 'up.id')
            ->leftJoin('categories as buy', 'r.buy_curr', '=', 'buy.id')
            ->leftJoin('categories as sell', 'r.sell_curr', '=', 'sell.id')
            ->leftJoin('corporate_customers as cc', 'r.customer_id', '=', 'cc.id')
            ->leftJoin('corporate_customers as cg', 'r.customer_id', '=', 'cg.id')
            ->whereNull('r.deleted_at')
            ->where('r.posted', $posted)

            // keep all your ->when() filters here
            // ->when($fromDate && $toDate, function ($q) use ($fromDate, $toDate) {
            //     $q->whereBetween('r.created_at', [
            //         $fromDate . ' 00:00:00',
            //         $toDate . ' 23:59:59',
            //     ]);
            // })
            ->when($fromDate && $toDate, function ($q) use ($fromDate, $toDate) {
                $fromUtc = Carbon::parse($fromDate . ' 00:00:00', 'Asia/Singapore')->utc();
                $toUtc = Carbon::parse($toDate . ' 23:59:59', 'Asia/Singapore')->utc();

                $q->whereBetween('r.created_at', [$fromUtc, $toUtc]);
            })

            ->when($keyword !== '', function ($q) use ($keyword) {
                $q->where(function ($qq) use ($keyword) {
                    $qq->where('r.remit_code', 'like', "%{$keyword}%")
                    ->orWhere('r.customer_code', 'like', "%{$keyword}%")
                    ->orWhere('r.customer_name', 'like', "%{$keyword}%")
                    ->orWhere('r.customer_mobile_no', 'like', "%{$keyword}%")
                    ->orWhere('r.customer_nric', 'like', "%{$keyword}%")
                    ->orWhere('r.beneficiary_name', 'like', "%{$keyword}%")
                    ->orWhere('r.beneficiary_bank_name', 'like', "%{$keyword}%")
                    ->orWhere('r.beneficiary_bank_account_number', 'like', "%{$keyword}%");
                });
            })

            ->when($amount !== '', function ($q) use ($amount) {
                $q->where(function ($qq) use ($amount) {
                    $qq->where('r.buy_amount', '>=', $amount)
                    ->where('r.total_amount', '>=', $amount);
                });
            })            

            ->when($serviceType !== null && $serviceType !== '', function ($q) use ($serviceType) {
                $q->where('r.service_type', $serviceType);
            })

            ->when($currency !== null && $currency !== '', function ($q) use ($currency) {
                $q->where('r.sell_curr', $currency);
            })

            ->when($screening !== null && $screening !== '' && $screening !== 'all', function ($q) use ($screening) {
                $q->where(function ($qq) use ($screening) {
                    $qq->where('r.customer_screening', $screening)
                    ->andWhere('r.beneficiary_screening', $screening);
                });
            })

            ->when($user !== '', function ($q) use ($user) {
                $q->where(function ($qq) use ($user) {
                    $qq->where('r.created_by', $user)
                    ->orWhere('r.updated_by', $user)
                    ->orWhere('r.payment_received_by', $user);
                });
            })            
            ;

        $summary = (clone $query)
            ->selectRaw('
                COUNT(*) as total_transaction,
                COALESCE(SUM(r.total_amount), 0) as total_amount,
                COALESCE(SUM(CASE WHEN r.collection_type IN (0,2) THEN r.total_amount ELSE 0 END), 0) as bank_amount,
                COALESCE(SUM(CASE WHEN r.collection_type = 1 THEN r.total_amount ELSE 0 END), 0) as cash_amount,
                COALESCE(SUM(CASE WHEN r.payment_status = 0 THEN r.total_amount ELSE 0 END), 0) as total_not_paid,
                COALESCE(SUM(CASE WHEN r.payment_status = 1 THEN r.total_amount ELSE 0 END), 0) as total_paid
            ')
            ->first();
                    
        $rows = (clone $query)
            ->select([
                'r.*',
                'u.username as created_name',
                'ua.username as updated_name',
                'up.username as received_name',
                'cg.customer_code as agent_code',
                'buy.code as buy_code',
                'sell.code as sell_code',
            ])
            ->orderByDesc('r.id')
            ->paginate($perPage);

        return RemitResource::collection($rows)->additional([
            'summary' => $summary,
        ]);
                
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RemitCreateRequest $request)
    {           
    
        $data = $request->validated();
        
        DB::beginTransaction();

        try {
            $baseCountryCode = SystemSetting::where('category', 'BASE_COUNTRY')
                ->where('sub_category', 'CODE')
                ->value('value') ?? 'SG';
            
            $baseCountryRow = Category::where('category', 'COUNTRY')
                ->where('code', $baseCountryCode)
                ->first();

            if (!$baseCountryRow) {
                return response()->json([
                    'error' => 'Base country not exist in categories.'
                ], 400);
            }

                
            $baseCurrency = SystemSetting::where('category', 'BASE_CURRENCY')->pluck('value')->first();
            if (!$baseCurrency) {
                return response()->json(['error' => 'Base currency not found'], 400);
            }

            $baseCurrencyId = Category::where('category', 'CURRENCY')
                ->where('code', $baseCurrency)
                ->pluck('id')
                ->first();
            if (!$baseCurrencyId) {
                return response()->json(['error' => 'Base currency not exist in categories.'], 400);
            }
            
            // Check BENE exist or not, not exist create!
            $beneficiaryId = (int) ($data['beneficiary_id'] ?? 0);
            
            if ($beneficiaryId === 0) {

                $beneficiaryTable = (int) $data['customer_type'] === 1
                ? 'corporate_customer_beneficiaries'
                : 'cash_customer_beneficiaries';

                $customerColumn = (int) $data['customer_type'] === 1
                ? 'corporate_customer_id'
                : 'cash_customer_id';

                $beneficiaryId = DB::table($beneficiaryTable)->insertGetId([
                    $customerColumn => $data['customer_id'],
                    // 'beneType' => $data['screening_id'],
                    'name' => $data['beneficiary_name'],
                    'mobile_no' => $data['beneficiary_phone'],
                    'country' => $data['beneficiary_country_id'],
                    'address' => strtoupper(trim($data['beneficiary_address'])),
                    'postalCode' => $data['beneficiary_postcode'],
                    'bankName' => strtoupper($data["bank_name"]),
                    'swiftCode' => $data['swiftCodeId'],
                    'bankBranch' => strtoupper(trim($data['bank_branch'])),
                    'bankAccountNumber' => $data["bank_account_number"],
                    'relationship' => $data['relationship_id'],
                    'sourceOfFund' => $data['source_fund_id'],
                    'screeningType' => $data['screening_id'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                            
            }

            $remit = Remits::create([

                'remit_type' => $data["remit_type"],
                'collection_type' => $data["collection_type"],
                'trans_origin' => $data["trans_origin"],

                'customer_id' => $data["customer_id"],
                'customer_type' => $data["customer_type"],

                'customer_code' => $data["customer_code"],
                'customer_name' => $data["customer_name"],
                'customer_nric' => $data["customer_nric"],
                'customer_mobile_no' => $data["customer_mobile"],
                'customer_nationality_name' => $data["customer_nationality"],
                'customer_address' => $data["customer_address"],

                'buy_curr' => $baseCurrencyId,
                'sell_curr' => $data["currency_id"],  

                'useBase' => $data["use_base"], 
                'rate_exchange' => $data["rate_exchange"], 
                'rate_conversion' => $data["rate_conversion"], 

                'buy_amount' => $data["amount_base"], 
                'sell_amount' => $data["amount"], 

                'service_type' => $data["service_type"], 
                'service_fee' => $data["service_fee"], 
                
                'total_amount' => $data["total"], 

                'beneficiary_id' => $beneficiaryId, 
                'beneficiary_name' => strtoupper($data["beneficiary_name"]), 

                'beneficiary_address' => strtoupper($data["beneficiary_address"]), 
                'beneficiary_postal_code' => $data["beneficiary_postcode"], 
                'beneficiary_mobile_no' => $data["beneficiary_phone"], 

                'beneficiary_country_id' => $data["beneficiary_country_id"], 
                'beneficiary_country_name' => $data["beneficiary_country"], 

                'beneficiary_swiftcode_id' => $data["swiftCodeId"], 
                'beneficiary_swiftcode' => strtoupper($data["swiftCode"]), 

                'beneficiary_bank_name' => strtoupper($data["bank_name"]), 
                'beneficiary_bank_branch' => strtoupper($data["bank_branch"]), 
                'beneficiary_bank_account_number' => $data["bank_account_number"], 

                'purpose_id' => $data["purpose_id"], 
                'purpose' => strtoupper($data["purpose"]), 

                'beneficiary_screening_type_id' => $data["screening_id"], 
                'beneficiary_screening_type' => strtoupper($data["screening"]), 

                'beneficiary_relationship_id' => $data["relationship_id"], 
                'beneficiary_relationship' => strtoupper($data["relationship"]), 

                'beneficiary_source_of_fund_id' => $data["source_fund_id"], 
                'beneficiary_source_of_fund' => strtoupper($data["source_fund"]), 

                'branch_id' => auth()->user()->location_id,

                'remarks' => $data["remark"], 
                'created_by' =>  auth()->id(),
                'updated_by' =>  auth()->id(),

            ]);

            //GENERATE REMIT CODE/ TRANS CODE = will be A0000001, S0000001 or W00000001
            $remitCode = RunningNumberService::generate('REMIT', $data["trans_origin"]);
            $remit->remit_code = $remitCode;

            //this below too simple
            // $remitCode = $data["transOrigin"] . str_pad($remit->id, 6, '0', STR_PAD_LEFT);
            // $remit->remit_code = $remitCode;
            $remit->save();


            //SCREENING PART
            // 0 = pending / not started
            // 1 = clean / approved
            // 2 = review required
            // 3 = rejected / blocked
            // 4 = failed API
            // 5 = processing

            $customerDob = null;
            $customerIdentifier = null;
            if ((int) $data['customer_type'] === 1) {
                $customerDob = DB::table('corporate_customers')
                    ->where('id', $data['customer_id'])
                    ->value('incorporateDate'); // or your correct company date column
            } else {
                $cashCustomer = DB::table('cash_customers as cc')
                    ->leftJoin('categories as idc', function ($join) {
                    $join->on('cc.id_type', '=', 'idc.id')
                        ->where('idc.category', 'IDENTIFIER');
                    })
                    ->where('cc.id', $data['customer_id'])
                    ->select([
                    'cc.dob',
                    'cc.id_type',
                    'idc.name as id_type_name',
                    'idc.code as id_type_code',
                    ])
                    ->first();

                $customerDob = $cashCustomer?->dob;
                $customerIdentifier = $cashCustomer?->id_type_name;
            }

            $customerScreening = Screening::create([
                'customer_type' => $data['customer_type'],
                'screening_type_id' => $data['screening_id'], // from frontend
                'entity_id' => $data['customer_id'],
                'entity_name' => strtoupper($data['customer_name']),
                'entity_dob' => $customerDob,
                'entity_identifier' => $customerIdentifier,
                'entity_ic' => $data['customer_nric'] ?? null,
                'entity_address' => strtoupper($data['customer_address'] ?? ''),
                'entity_country_code' => $data['customer_country_code'] ?? $baseCountryRow->code,
                'entity_nationality_code' => $data['customer_nationality_code'] ?? null,
                'entity_bank_name' => null,
                'entity_bank_account' => null,

                'is_bene' => 0,
                'is_manual' => 0,
                'remit_id' => $remit->id,

                'country_id' =>  $baseCountryRow->id ?? null,
                'country_name' => $baseCountryRow->name ?? null,

                'screened_at' => null,
                'provider' => null,

                'score_match' => 0,

                'status' => 0,
                'approved_status' => 0,

                'created_by' => auth()->id(),
                'updated_by' => auth()->id(),
            ]);        
            
            $beneCountryCode = $data['beneficiary_country_code'] ?? null;

            $beneficiaryScreening = Screening::create([
                'customer_type' => null,
                'screening_type_id' => $data['screening_id'], // from frontend
                'entity_id' => $beneficiaryId,
                'entity_name' => strtoupper($data['beneficiary_name']),
                'entity_dob' => null,
                'entity_identifier' => null,
                'entity_ic' => null,
                'entity_address' => strtoupper($data['beneficiary_address'] ?? ''),
                'entity_country_code' => $beneCountryCode,
                'entity_nationality_code' => $beneCountryCode,
                'entity_bank_name' => strtoupper($data['bank_name'] ?? ''),
                'entity_bank_account' => $data['bank_account_number'] ?? null,

                'is_bene' => 1,
                'is_manual' => 0,
                'remit_id' => $remit->id,

                'country_id' => $data['beneficiary_country_id'] ?? null,
                'country_name' => $data['beneficiary_country'] ?? null,

                'screened_at' => null,
                'provider' => null,

                'score_match' => 0,

                'status' => 0,
                'approved_status' => 0,

                'created_by' => auth()->id(),
                'updated_by' => auth()->id(),
            ]);

            $remit->update([
                'customer_screening' => 5, // processing
                'customer_screening_result_id' => $customerScreening->id,

                'beneficiary_screening' => 5, // processing
                'beneficiary_screening_result_id' => $beneficiaryScreening->id,
            ]);

            DB::commit();

            //send to dispatch
            RunScreeningJob::dispatch($remit->id)->afterCommit();    
            //END SCREENING PART

            return response()->json($remit, 201);
        } catch (\Throwable $e) {

            DB::rollBack();

            return response()->json([
            'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function getCommissionRate(Request $request){
        // Validate input
        $validated = $request->validate([
            'serviceType' => 'required|integer',
            'customerType' => 'required|integer',
            'customerID' => 'required|integer',
            'currencyID' => 'required|integer',
        ]);

        // Map service type
        $column = 'normal';
        if ((int) $validated['serviceType'] === 1) {
            $column = 'express';
        } elseif ((int) $validated['serviceType'] === 2) {
            $column = 'wallet';
        }
        
        $serviceCharge = ServiceCharges::where('currency_id', $validated['currencyID'])->first();
                    
        if ($serviceCharge && $serviceCharge->$column !== null) {
            return response()->json([
                'value' => $serviceCharge->$column
            ]);
        }
        
        $commissionType = strtoupper($column); // NORMAL / EXPRESS / WALLET

        // Fetch commission rate based on service type and customer ID
        // $commission_type = "";
        // if ($validated['serviceType'] === 0){
        //     $commission_type = "NORMAL";
        // }else if ($validated['serviceType'] === 1){
        //     $commission_type = "EXPRESS";
        // }else{
        //     $commission_type = "WALLET";
        // }

        $commissionRate = SystemSetting::where('category', 'SYSTEM_CONFIG')
            ->where('sub_category', 'COMMISSION_' . $commissionType)
            ->first();

        if ($commissionRate) {
            return response()->json(['value' => $commissionRate->value]);
        }       

        return response()->json(['value' => 0], 404);  // Return 0 if not found

    }

    public function getPayments($id)
    {
        $rows = DB::table('remits_payment')
            ->where('remit_id', $id)
            ->whereNull('deleted_at')
            ->orderBy('row_no')
            ->get();

        return response()->json([
            'data' => $rows
        ]);
    }    

    public function savePayments(Request $request, $id)
    {
        $validated = $request->validate([
            'payment_date' => 'required|date',
            'payment_status' => 'required|integer|in:0,1,2',
            'payments' => 'required|array|min:1',
            'payments.*.row_no' => 'required|integer',
            'payments.*.settlement_id' => 'required|integer',
            'payments.*.settlement_name' => 'required|string',
            'payments.*.paid_amount' => 'required|numeric|min:0.01',
        ]);

        return DB::transaction(function () use ($validated, $id) {
            $remit = Remits::findOrFail($id);

            if ($validated['payment_status'] == 2 && empty($remit->payment_code)) {
                $prefix = 'R' . strtoupper($remit->trans_origin ?? 'X');            
                $remit->payment_code = RunningNumberService::generate('PAYMENT', $prefix);
            }
                    
            foreach ($validated['payments'] as $payment) {
            $row = RemitsPayment::where('remit_id', $remit->id)
                ->where('row_no', $payment['row_no'])
                ->first();

            if ($row) {
                $row->update([
                'settlement_id' => $payment['settlement_id'],
                'paid_mode'     => $payment['settlement_name'],
                'paid_amount'   => $payment['paid_amount'],
                'payment_date'  => $validated['payment_date'],
                'updated_by'    => auth()->id(),
                ]);
            } else {
                RemitsPayment::create([
                'remit_id'      => $remit->id,
                'row_no'        => $payment['row_no'],
                'settlement_id' => $payment['settlement_id'],
                'paid_amount'   => $payment['paid_amount'],
                'paid_mode'     => $payment['settlement_name'],
                'payment_date'  => $validated['payment_date'],
                'created_by'    => auth()->id(),
                'updated_by'    => auth()->id(),
                ]);
            }
            }

            $remit->payment_status = (int) $validated['payment_status'];
            $remit->payment_received_by = auth()->id();
            // if (empty($remit->payment_at)) {
            //     $remit->payment_at = now(); // Laravel helper (better than date())
            // }
            if ($validated['payment_status'] == 2 && empty($remit->payment_at)) {
                $remit->payment_at = now();
            }            
            $remit->save();

            return response()->json([
                'message' => 'Payment updated successfully',
                'payment_status' => $remit->payment_status,
            ]);
        });
    }


}
