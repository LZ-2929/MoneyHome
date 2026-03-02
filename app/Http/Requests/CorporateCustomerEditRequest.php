<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CorporateCustomerEditRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        $corporateCustomerRoute = $this->route('corporateCustomer');
        if (! $user) return false;
        if (! $corporateCustomerRoute) return false;
        return $user->can('update', $corporateCustomerRoute);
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

            // General
            'agent' => 'boolean',
            'bank' => 'boolean',
            'tradingType' => 'nullable|string|max:255',
            'masCustomerType' => 'nullable|string|max:255',

            // Company
            'name' => 'required|string|max:255',
            'register_no' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'incorporateDate' => 'required|date',
            'mc_license_no' => 'nullable|string|max:255',
            'issuingAuthority' => 'nullable|string|max:255',
            'validFrom' => 'nullable|date',
            'validTill' => 'nullable|date',
            'country' => 'required|string|max:255',
            'address' => 'required|string|max:255',
            'address_2' => 'nullable|string|max:255',
            'postal_code' => 'required|string|max:20',
            'unit' => 'nullable|string|max:50',
            'notApplicableUnit' => 'boolean',
            'phone1' => 'nullable|string|max:50',
            'phone2' => 'nullable|string|max:50',
            'mobile_no' => 'nullable|string|max:50',
            'fax' => 'nullable|string|max:50',
            'email' => 'required|email|max:255',
            'remarks' => 'nullable|string|max:500',
            
            // Company Representative
            'repName' => 'nullable|string|max:255',
            'repIc' => 'nullable|string|max:255',
            'repNationality' => 'nullable|string|max:255',
            'repDob' => 'nullable|date',
            'repIdentifierType' => 'nullable|string|max:255',
            'repDoe' => 'nullable|date',
            'repPosition' => 'nullable|string|max:255',
            'repCountry' => 'nullable|string|max:255',
            'repAddress1' => 'nullable|string|max:255',
            'repAddress2' => 'nullable|string|max:255',
            'repPostalCode' => 'nullable|string|max:20',
            'repUnitNo' => 'nullable|string|max:50',
            'repNotApplicable' => 'boolean',
            'repPhoneNumber' => 'nullable|string|max:50',
            'repFax' => 'nullable|string|max:50',
            'repEmail' => 'nullable|email|max:255',

            // File uploads
            'acraCopyFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',
            'companyMemorandumFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',
            'licenseCopyFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',

            'location_id' => 'required|integer|exists:locations,id',
            'active' => 'boolean',
        ];
    }
}
