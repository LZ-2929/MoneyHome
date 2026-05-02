<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RemitCreateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'trans_origin'           => 'required|string',
            'remit_type'            => 'required|integer',
            'collection_type'       => 'required|integer', //0 bank 1 cash 2 wallet

            'customer_id'           => 'required|integer',
            'customer_type'         => 'required|integer', //0customer 1 company

            'customer_code'         => 'nullable|string',
            'customer_name'         => 'required|string',
            'customer_nric'         => 'required|string',
            'customer_mobile'       => 'required|string',
            'customer_nationality'  => 'required|string',
            'customer_nationality_code'  => 'required|string',
            'customer_address'      => 'required|string',

            // 'buy_curr_id'           => 'nullable|integer',
            'currency_id'          => 'required|integer',

            'use_base'              => 'required|integer',
            'rate_exchange'         => 'required|numeric|min:0.0000001',
            'rate_conversion'       => 'required|numeric|min:0.0000001',

            'amount'                => 'required|numeric|min:0.0000001',
            'amount_base'           => 'required|numeric|min:0.0000001',

            'service_type'          => 'nullable|integer',
            'service_fee'           => 'required|numeric',

            'total'                 => 'required|numeric|min:0.0000001',

            'beneficiary_id'        => 'nullable|integer',
            'beneficiary_name'      => 'required|string',

            'beneficiary_address'   => 'required|string',
            'beneficiary_postcode'  => 'nullable|string',
            'beneficiary_phone'     => 'required|string',

            'beneficiary_country'   => 'required|string',
            'beneficiary_country_id'   => 'required|integer',
            'beneficiary_country_code' => 'required|string',

            'swiftCodeId'           => 'nullable|integer',
            'swiftCode'             => 'nullable|string',

            'bank_name'             => 'required|string',
            'bank_branch'           => 'required|string',
            'bank_account_number'   => 'required|string',

            'purpose_id'            => 'nullable|integer',
            'purpose'               => 'required|string',

            'screening_id'          => 'nullable|integer',
            'screening'             => 'required|string',

            'relationship_id'       => 'nullable|integer',
            'relationship'          => 'required|string',

            'source_fund_id'        => 'nullable|integer',
            'source_fund'           => 'required|string',
        
            'remark'                => 'nullable|string',

            ];
    }
}
