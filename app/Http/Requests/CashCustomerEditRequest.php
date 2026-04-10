<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CashCustomerEditRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        $cashCustomerRoute = $this->route('cashCustomer');
        if (! $user) return false;
        if (! $cashCustomerRoute) return false;
        return $user->can('update', $cashCustomerRoute);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'customer_code' => 'required|string|max:255',
            'ic' => 'required|string|max:255',
            'name' => 'required|string|max:255',
            'dob' => 'required|date',
            'doe' => 'nullable|date',
            'nationality' => 'required|string|max:255',
            'id_type' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'postal_code' => 'required|string|max:20',
            'address' => 'required|string|max:255',
            'address_2' => 'nullable|string|max:255',
            'unit' => 'nullable|string|max:50',
            'telephone_no' => 'nullable|string|max:50',
            'mobile_no' => 'required|string|max:50',
            'MASType' => 'nullable|string|max:255',
            'pendingRemarks' => 'nullable|string|max:500',
            'employmentType' => 'nullable|string|max:255',
            'sourceOfIncome' => 'nullable|string|max:255',
            'occupation' => 'nullable|string|max:255',
            'monthlyIncome' => 'nullable|numeric|min:0',
            'companyName' => 'nullable|string|max:255',
            'creditLimit' => 'nullable|numeric|min:0',
            'employmentAddress' => 'nullable|string|max:255',

            'active' => 'boolean',

            'beneficiaries' => 'nullable|array',
            'beneficiaries.*.id' => 'nullable|integer|exists:cash_customer_beneficiaries,id',
            'beneficiaries.*.name' => 'required|string|max:255',
            'beneficiaries.*.mobile_no' => 'nullable|string|max:50',
            'beneficiaries.*.country' => 'nullable|string|max:100',
            'beneficiaries.*.address' => 'nullable|string|max:255',
            'beneficiaries.*.postalCode' => 'nullable|string|max:20',
            'beneficiaries.*.bankName' => 'nullable|string|max:255',
            'beneficiaries.*.bankAccountNumber' => 'nullable|string|max:50',
            'beneficiaries.*.swiftCode' => 'nullable|string|max:50',
            'beneficiaries.*.bankBranch' => 'nullable|string|max:255',
            'beneficiaries.*.relationship' => 'nullable|string|max:100',
            'beneficiaries.*.sourceOfFund' => 'nullable|string|max:255',
            'beneficiaries.*.screeningType' => 'nullable|string|max:100',

            'nricFront'       => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'nricBack'        => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'customerPhoto'   => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'momDocument'     => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'addressProof'    => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'additionalDocs.*'=> 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',

            'refType' => 'nullable|in:POINT_MARGIN,FIXED_AMOUNT',
            'refMargin' => 'nullable|numeric|min:0',
            'refPoint' => 'nullable|numeric|min:0',
            'refPerTransaction' => 'nullable|numeric|min:0',
        ];
    }
}
