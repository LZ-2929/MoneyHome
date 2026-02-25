<?php

namespace App\Http\Controllers;

use App\Exports\CashCustomerExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\CashCustomerCreateRequest;
use App\Http\Requests\CashCustomerEditRequest;
use App\Http\Requests\CashCustomerListRequest;
use App\Http\Resources\CashCustomerResource;
use App\Models\CashCustomer;
use Maatwebsite\Excel\Facades\Excel;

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
        $r->orderBy('id', 'desc');
        return CashCustomerResource::collection($r->paginate($request->pageSize));
    }

    public function store(CashCustomerCreateRequest $request)
    {
        $data = $request->validated();
        $user = auth()->user();
        if(!isset($user->location_id)) {
            return response()->json(['message' => 'Invalid branch'], 400);
        }

        $data['location_id'] = $user->location_id;
        $ccustomer = CashCustomer::create($data);
        return (new CashCustomerResource($ccustomer))->response()->setStatusCode(201);
    }

    public function update(CashCustomerEditRequest $request, CashCustomer $cashCustomer)
    {
        $data = $request->validated();
        $cashCustomer->update($data);
        return response()->json(['data' => $cashCustomer]);
    }

    // public function destroy(User $user)
    // {
    //     $this->authorize('delete', $user);
    //     $user->delete();
    //     return response()->json(null, 204);
    // }


    public function exportExcel()
    {
        return Excel::download(
            new CashCustomerExport,
            'CashCustomer.xlsx'
        );
    }
}
