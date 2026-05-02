<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RemitResource extends JsonResource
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
            'remit_code' => $this->remit_code,
            'collection_type' => $this->collection_type,
            'trans_origin' => $this->trans_origin,

            'created_at' => $this->created_at,
            'created_name' => strtoupper($this->created_name),

            'updated_at' => $this->updated_at,
            'updated_name' => strtoupper($this->updated_name),
            
            'customer' => [
                "id" => (int) $this->customer_id,
                "name" => $this->customer_name,
                "code" => $this->customer_code,
                'screening' => $this->customer_screening,
            ],

            'buy' => [
                'id'   => (int) $this->buy_curr,
                'name' => $this->buy_code,
                'amount'  => (float) $this->buy_amount,
            ],

            'sell' => [
                'id'   => (int) $this->sell_curr,
                'name' => $this->sell_code,
                'amount'  => (float) $this->sell_amount,
            ],
            
            "beneficiary" => [
                'name' => $this->beneficiary_name,
                'bank_name' => $this->beneficiary_bank_name,
                'bank_account_number' => $this->beneficiary_bank_account_number,
                'swiftcode' => $this->beneficiary_swiftcode,
                'screening' => $this->beneficiary_screening,
            ],

            'use_base' => (int) $this->useBase,

            'rate_exchange' => (float) $this->rate_exchange,
            'rate_conversion' => (float) $this->rate_conversion,

            'service_fee' => (float) $this->service_fee,
            'total_amount' => (float) $this->total_amount,

            'payment' => [
                'status' => (int) $this->payment_status,
                'label' => match((int) $this->payment_status) {
                                0 => 'Pending',
                                1 => 'Partial',
                                2 => 'Done',
                                default => 'Unknown',
                            },
                'code'  => $this->payment_code,
                'received_name' => $this->received_name,
                'date' => $this->payment_at,
            ],            

            'agent' => [
                'id' => (int) $this->agent_id,
                'code' => $this->agent_code,
                'fee' => (float) $this->agent_fee,
                'amount' => (float) $this->agent_amount,
            ],    

            'posted' => (int) $this->posted,
            'is_suspicious' => (int) $this->is_suspicious,

        ];
    }
}
