<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\RoleListRequest;
use App\Http\Resources\RoleListingResource;
use App\Http\Resources\RoleOptionResource;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use App\Models\Role;

class RoleController extends Controller
{
    public function index(RoleListRequest $request)
    {
        $r = Role::withCount('users');
        $this->applySearchFilter($r, $request, 'name');
        return RoleListingResource::collection($r->paginate(25));
    }
    
    public function show($id)
    {
        $role = Role::findOrFail($id);
        $role->load('permissions');
        return response()->json(['data' => $role]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable',
            'active' => 'required|boolean'
        ]);
        $role = Role::create(['name' => $data['name'], 'description' => $data['description'], 'active' => $data['active'], 'guard_name' => 'web']);
        return response()->json(['data' => $role], 201);
    }

    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable',
            'active' => 'required|boolean'
        ]);
        $role->update($data);
        return response()->json(['data' => $role]);
    }

    public function destroy($id)
    {
        $role = Role::findOrFail($id);
        $role->delete();
        return response()->json(null, 204);
    }

    public function assignPermissions($roleId, Request $request)
    {
        $role = Role::findOrFail($roleId);
        $permissionIds = $request->input('permissionIds', []);
        $permissions = Permission::whereIn('id', $permissionIds)->get();
        // If permissions exist and the role guard does not match, align the role's guard
        if ($permissions->isNotEmpty()) {
            $firstGuard = $permissions->first()->guard_name ?? null;
            if ($firstGuard && $role->guard_name !== $firstGuard) {
                $role->guard_name = $firstGuard;
                $role->save();
            }
        }

        $role->syncPermissions($permissions);
        return response()->json(['data' => ['role_id' => $role->id, 'permissions' => $permissions->pluck('id')]]);
    }


    public function optionListing()
    {
        return RoleOptionResource::collection(Role::where('active', true)->get());
    }
}
