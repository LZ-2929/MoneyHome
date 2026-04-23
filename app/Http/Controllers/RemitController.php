<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\RemitCreateRequest;

use App\Models\Remits;
use App\Models\SystemSetting;
use App\Models\Category;

use Illuminate\Support\Facades\DB;

class RemitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RemitCreateRequest $request)
    {           
        $data = $request->validated();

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
        
        // return response()->json(['baseCurrencyId' => $baseCurrencyId]);

        $remit = Remits::create([

            'remit_type' => $data["remit_type"],

            'customer_id' => $data["customer_id"],
            'customer_code' => $data["customer_code"],
            'customer_name' => $data["customer_name"],
            'customer_mobile' => $data["customer_mobile"],
            'customer_nationality' => $data["customer_nationality"],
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

            'beneficiary_id' => $data["beneficiary_id"], 
            'beneficiary_name' => strtoupper($data["beneficiary_name"]), 

            'beneficiary_address' => strtoupper($data["beneficiary_address"]), 
            'beneficiary_postal_code' => $data["beneficiary_postcode"], 
            'beneficiary_mobile_no' => $data["beneficiary_phone"], 

            'beneficiary_country_id' => $data["beneficiary_country"], 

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

            'remarks' => $data["remark"], 
            'created_by' =>  auth()->id(),

        ]);

        //GENERATE REMIT CODE/ TRANS CODE = will be A0000001, S0000001 or W00000001
        $remitCode = $data["transOrigin"] . str_pad($remit->id, 6, '0', STR_PAD_LEFT);
        $remit->remit_code = $remitCode;
        $remit->save();

        return response()->json($remit, 201);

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
        ]);

        // Fetch commission rate based on service type and customer ID
        $commission_type = "";
        if ($validated['serviceType'] === 0){
            $commission_type = "NORMAL";
        }else{
            $commission_type = "EXPRESS";
        }
        $commissionRate = SystemSetting::where('category', 'SYSTEM_CONFIG')
            ->where('sub_category', 'COMMISSION_' . $commission_type)
            ->first();

        if ($commissionRate) {
            return response()->json(['value' => $commissionRate->value]);
        } else {
            return response()->json(['value' => 0], 404);  // Return 0 if not found
        }        
    }
}
