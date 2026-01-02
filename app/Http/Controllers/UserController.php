<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserListRequest;
use App\Http\Resources\UserListingResource;
use App\Models\User;
use Exception;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function index(UserListRequest $request)
    {
        $r = User::query();
        if(isset($request->role) && $request->role !== 'all') {
            $r->role($request->role, 'web');
        }
        
        $this->applySearchFilter($r, $request, 'query', ['username', 'name', 'email']);
        $this->applyGeneralFilter($r, $request);
        return UserListingResource::collection($r->paginate(25));
    }
    
    public function show($id)
    {
        $role = User::findOrFail($id);
        $role->load('permissions');
        return response()->json(['data' => $role]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([]);
        $role = User::create(['name' => $data['name'], 'description' => $data['description'], 'active' => $data['active'], 'guard_name' => 'web']);
        return response()->json(['data' => $role], 201);
    }

    public function update(Request $request, $id)
    {
        $role = User::findOrFail($id);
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
        $role = User::findOrFail($id);
        $role->delete();
        return response()->json(null, 204);
    }

    public function assignRole(Request $request, User $user)
    {
        $roleId = $request->input('roleId');
        if (! $roleId) return response()->json(['message' => 'roleId is required'], 422);
        try {
            $role = Role::findOrFail($roleId);
            $user->syncRoles([$role]);
            return response()->json(['data' => ['user_id' => $user->id, 'role_id' => $role->id]]);
        } catch (Exception $e) {
            return response()->json(['message' => 'Role not found'], 404);
        }
    }
}
