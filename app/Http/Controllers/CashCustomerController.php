<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CashCustomerListRequest;
use App\Http\Resources\CashCustomerResource;
use App\Models\CashCustomer;
use Illuminate\Http\Request;

class CashCustomerController extends Controller
{
    public function index(CashCustomerListRequest $request)
    {
        $r = CashCustomer::query()->with('location');
        
        $this->applySearchFilter($r, $request, 'nameQuery', ['name']);
        $this->applySearchFilter($r, $request, 'phoneQuery', ['telephone_no', 'mobile_no']);
        $this->applyGeneralFilter($r, $request);
        if(isset($request->locationQuery)) {
            $r->whereHas('location', function($q) use($request) {
                $q->where('name', 'like', "%{$request->locationQuery}%");
            });
        }        
        return CashCustomerResource::collection($r->paginate($request->pageSize));
    }

    // public function store(UserCreateRequest $request)
    // {
    //     $data = $request->validated();
    //     if (isset($data['password'])) $data['password'] = bcrypt($data['password']);

    //     $user = User::create($data);
    //     return (new UserResource($user))->response()->setStatusCode(201);
    // }

    // public function update(UserUpdateRequest $request, User $user)
    // {
    //     $data = $request->validated();
    //     $user->update($data);
    //     return response()->json(['data' => $user]);
    // }

    // public function destroy(User $user)
    // {
    //     $this->authorize('delete', $user);
    //     $user->delete();
    //     return response()->json(null, 204);
    // }
}
