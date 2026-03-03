<?php

namespace App\Http\Requests;

use App\Models\CashCustomer;
use Illuminate\Foundation\Http\FormRequest;

class CashCustomerCreateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        if (! $user) return false;
        return $user->can('create', CashCustomer::class);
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
            'id_type' => 'required|in:NRIC,PASSPORT,FIN,OTHER',
            'country' => 'required|string|max:255',
            'postal_code' => 'required|string|max:20',
            'address' => 'required|string|max:255',
            'address_2' => 'nullable|string|max:255',
            'unit' => 'nullable|string|max:50',
            'telephone_no' => 'required|string|max:50',
            'mobile_no' => 'nullable|string|max:50',

            // ✅ Additional fields from CustomerDetailsView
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
            'location_id' => 'nullable|integer|exists:locations,id',
        ];
    }
}
