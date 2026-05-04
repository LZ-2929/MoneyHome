<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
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
            'username' => $this->username,
            'email' => $this->email,
            'location_id' => $this->location_id,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            'permissions' => $this->getPermissionNames() ?? [],
            'role' => $this->getRoleNames()->first() ?? "",
        ];
    }

    /**
     * Get all permission names assigned to the user (via their roles).
     */
    protected function getPermissionNames()
    {
        if (! method_exists($this->resource, 'getAllPermissions')) {
            return [];
        }
        return $this->resource->getAllPermissions()->pluck('name')->toArray();
    }
}
