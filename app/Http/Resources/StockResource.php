<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StockResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'stock_code' => $this->stock_code,

            'agent_id' => $this->agent_id,
            'agent_name' => $this->agent->name ?? null, 
            'agent_code' => $this->agent->agent_code ?? null, 
            
            'buy_curr' => $this->buy_curr,
            'buy_currency_code' => $this->buyCurrency->code ?? null,
            'buy_amount'  => (float) $this->buy_amount,
            'buy_rate'    => (float) $this->buy_rate,

            'sell_currency' => $this->sell_curr,
            'sell_currency_code' => $this->sellCurrency->code ?? null,
            'sell_amount' => (float) $this->sell_amount,
            'sell_rate'   => (float) $this->sell_rate,

            'rate_exchange'   => (float) $this->rate_exchange,
            'rate_conversion'   => (float) $this->rate_conversion,

            'balance' => (float) $this->balance,
            'status'  => (int) $this->status,

            'purchased_date' => optional($this->purchased_date)->format('Y-m-d'),

            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,

            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
        ]; 
    }
}
