<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserCreateRequest;
use App\Http\Requests\UserListRequest;
use App\Http\Requests\UserUpdateRequest;
use App\Http\Resources\UserListingResource;
use App\Http\Resources\UserResource;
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

    public function store(UserCreateRequest $request)
    {
        $data = $request->validated();
        if (isset($data['password'])) $data['password'] = bcrypt($data['password']);

        $user = User::create($data);
        return (new UserResource($user))->response()->setStatusCode(201);
    }

    public function update(UserUpdateRequest $request, $id)
    {
        $data = $request->validated();
        $role = User::findOrFail($id);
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
