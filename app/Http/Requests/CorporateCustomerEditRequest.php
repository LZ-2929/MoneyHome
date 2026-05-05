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
            'agent_code' => 'nullable',
            'bank' => 'boolean',
            'tradingType' => 'nullable|string|max:255',
            'masCustomerType' => 'nullable|in:0,1,2,3,4,5,6,7,8,9',

            // Company
            'name' => 'required|string|max:255',
            'register_no' => 'nullable|string|max:255',
            'type' => 'nullable|in:0,1,2,3',
            'incorporateDate' => 'nullable|date',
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
            'phone1' => 'required|string|max:50',
            'phone2' => 'nullable|string|max:50',
            'fax' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:255',
            'remarks' => 'nullable|string|max:500',
            
            // Company Representative
            'repName' => 'required|string|max:255',
            'repIc' => 'required|string|max:255',
            'repNationality' => 'required|string|max:255',
            'repDob' => 'nullable|date',
            'repIdentifierType' => 'nullable|string|max:255',
            'repDoe' => 'nullable|date',
            'repPosition' => 'required|string|max:255',
            'repCountry' => 'required|string|max:255',
            'repAddress1' => 'nullable|string|max:255',
            'repAddress2' => 'nullable|string|max:255',
            'repPostalCode' => 'nullable|string|max:20',
            'repUnitNo' => 'nullable|string|max:50',
            'repNotApplicable' => 'boolean',
            'repPhoneNumber' => 'required|string|max:50',
            'repFax' => 'nullable|string|max:50',
            'repEmail' => 'nullable|email|max:255',

            // Company Contact
            'contact_as_rep' => 'boolean',
            'contactName' => 'nullable|string|max:255',
            'contactIc' => 'nullable|string|max:255',
            'contactNationality' => 'nullable|string|max:255',
            'contactDob' => 'nullable|date',
            'contactIdentifierType' => 'nullable|string|max:255',
            'contactDoe' => 'nullable|date',
            'contactPosition' => 'nullable|string|max:255',
            'contactCountry' => 'nullable|string|max:255',
            'contactAddress1' => 'nullable|string|max:255',
            'contactAddress2' => 'nullable|string|max:255',
            'contactPostalCode' => 'nullable|string|max:20',
            'contactUnitNo' => 'nullable|string|max:50',
            'contactNotApplicable' => 'boolean',
            'contactPhoneNumber' => 'nullable|string|max:50',
            'contactFax' => 'nullable|string|max:50',
            'contactEmail' => 'nullable|email|max:255',

            // File uploads
            'acraCopyFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',
            'companyMemorandumFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',
            'licenseCopyFile' => 'nullable|file|mimes:pdf,jpg,png|max:5120',
            'nricFront'       => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'nricBack'        => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'customerPhoto'   => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'momDocument'     => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'addressProof'    => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
            'additionalDocs.*'=> 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',

            'active' => 'boolean',

            'beneficiaries' => 'nullable|array',
            'beneficiaries.*.id' => 'nullable|integer|exists:corporate_customer_beneficiaries,id',
            'beneficiaries.*.name' => 'required|string|max:255',
            'beneficiaries.*.mobile_no' => 'nullable|string|max:50',
            'beneficiaries.*.country' => 'required|string|max:100',
            'beneficiaries.*.address' => 'nullable|string|max:255',
            'beneficiaries.*.postalCode' => 'nullable|string|max:20',
            'beneficiaries.*.bankName' => 'required|string|max:255',
            'beneficiaries.*.bankAccountNumber' => 'required|string|max:50',
            'beneficiaries.*.swiftCode' => 'nullable|string|max:50',
            'beneficiaries.*.bankBranch' => 'nullable|string|max:255',
            'beneficiaries.*.relationship' => 'nullable|string|max:100',
            'beneficiaries.*.sourceOfFund' => 'nullable|string|max:255',
            'beneficiaries.*.screeningType' => 'nullable|in:0,1',


            'refType' => 'nullable|in:POINT_MARGIN,FIXED_AMOUNT',
            'refMargin' => 'nullable|numeric|min:0',
            'refPoint' => 'nullable|numeric|min:0',
            'refPerTransaction' => 'nullable|numeric|min:0',
        ];
    }
}
