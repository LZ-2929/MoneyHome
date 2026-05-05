<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StockCreateRequest extends FormRequest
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
            'agent_id'         => 'required|integer',
            'agent_code'       => 'required|string',
            'sell_currency_id' => 'required|integer|exists:categories,id',
            'sell_amount'      => 'required|numeric|min:0.0000001',
            'sell_rate'        => 'required|numeric|min:0.0000001',

            'buy_currency_id'  => 'required|integer|exists:categories,id',
            'buy_amount'       => 'required|numeric|min:0.0000001',
            'buy_rate'         => 'required|numeric|min:0.0000001',
            'rate_exchange'    => 'required|numeric|min:0.0000001',
            'rate_conversion'  => 'required|numeric|min:0.0000001',

            'date'   => 'required|date',
            'status' => 'required|in:0,1,2',
        ];
    }
}
