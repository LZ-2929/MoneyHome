<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StockListRequest extends FormRequest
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
            'itemsPerPage' => 'nullable|integer|min:10|max:500',
            'currentPage'  => 'nullable|integer|min:1',

            'search'   => 'nullable|string|max:100',
            'status'   => 'nullable|in:0,1,2,all',
            'agent'    => 'nullable|integer|exists:agents,id',
            
            'currency' => 'nullable|integer|exists:categories,id',

            //below here is for use on REMIT page
            //because reversal concept!!!!
            //REMIT we buy SGD we sell IDR
            //STOCK we sell SGD we buy IDR
            'sell_currency' => 'nullable|integer',
            'buy_currency'  => 'nullable|integer',            
            'with_balance' => 'nullable|in:0,1',
        ];
    }
}
