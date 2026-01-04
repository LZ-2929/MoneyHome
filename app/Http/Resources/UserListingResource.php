<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserListingResource extends JsonResource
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
            'name' => $this->name,
            'username' => $this->username,
            'email' => $this->email,
            'phone_no' => $this->phone_no,
            'active' => $this->active,
            'roles' => $this->getRoleNames() ?? [],
            'last_login_at' => $this->last_login_at,
            'location_id' => $this->location_id
        ];
    }

    /**
     * Get all role names assigned to the user.
     */
    protected function getRoleNames()
    {
        if (! method_exists($this->resource, 'getRoleNames')) {
            return [];
        }
        return $this->resource->getRoleNames()->toArray();
    }
}
