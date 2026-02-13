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
            'ic' => 'required|max:255',
            'name' => 'required|max:255',
            'dob' => 'required|date',
            'doe' => 'required|date',
            'nationality' => 'required',
            'id_type' => 'required|in:nric,passport,fin',
            'country' => 'required',
            'postal_code' => 'required',
            'address' => 'required',
            'address_2' => 'nullable',
            'unit' => 'nullable',
            'telephone_no' => 'required',
            'mobile_no' => 'nullable'
        ];
    }
}
