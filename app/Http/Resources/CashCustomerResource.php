<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CashCustomerResource extends JsonResource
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
            'customer_code' => $this->customer_code,
            'ic' => $this->ic,
            'name' => $this->name,
            'active' => $this->active,
            'dob' => optional($this->dob)->format('Y-m-d'),
            'doe' => optional($this->doe)->format('Y-m-d'),
            'nationality' => $this->nationality,
            'id_type' => $this->id_type,
            'country' => $this->country,
            'postal_code' => $this->postal_code,
            'address' => $this->address,
            'address_2' => $this->address_2,
            'unit' => $this->unit,
            'telephone_no' => $this->telephone_no,
            'mobile_no' => $this->mobile_no,
            'location_id' => $this->location_id,
            'location' => new LocationOptionResource($this->whenLoaded('location')),
            'created_at' => $this->created_at
        ];
    }
}
