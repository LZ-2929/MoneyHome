<?php

namespace App\Http\Requests;

use App\Models\CorporateCustomer;
use Illuminate\Foundation\Http\FormRequest;

class CorporateCustomerCreateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        if (! $user) return false;
        return $user->can('create', CorporateCustomer::class);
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
            'name' => 'required|max:255',
            'register_no' => 'required',
            'mc_license_no' => 'required',
            'contact_person' => 'required',
            'email' => 'required|email',
            'mobile_no' => 'required',
            'country' => 'required',
            'postal_code' => 'required',
            'address' => 'required',
            'address_2' => 'nullable',
            'unit' => 'nullable',
            'telephone_no' => 'nullable',
        ];
    }
}
