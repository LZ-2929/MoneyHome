<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CorporateCustomerResource extends JsonResource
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
            'name' => $this->name,
            'active' => $this->active,
            'register_no' => $this->register_no,
            'mc_license_no' => $this->mc_license_no,
            'contact_person' => $this->contact_person,
            'email' => $this->email,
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
