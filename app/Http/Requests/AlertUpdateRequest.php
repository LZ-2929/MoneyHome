<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AlertUpdateRequest extends FormRequest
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
            'name'        => 'required|string|max:255',
            'nric'        => 'nullable|string|max:50',
            'nationality' => 'nullable|string|max:100',
            'country'     => 'nullable|string|max:100',
            'type'        => 'nullable|in:Corporate,Individual',
            'dob'         => 'nullable|date',
            'description' => 'nullable|string|max:500',
            'list_type'   => 'required|in:haratan,mas',
        ];
    }
}
