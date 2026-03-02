<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CashCustomerCreateRequest;
use App\Http\Requests\CashCustomerEditRequest;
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
        $r->orderBy('id', 'desc');
        return CashCustomerResource::collection($r->paginate($request->pageSize));
    }

    public function store(CashCustomerCreateRequest $request)
    {
        $data = $request->validated();
        $user = auth()->user();
        $data = $request->validated();
        // Convert dd-mm-yyyy → Y-m-d
        if (!empty($data['dob'])) {
            $data['dob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['dob'])->format('Y-m-d');
        }
        if (!empty($data['doe'])) {
            $data['doe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['doe'])->format('Y-m-d');
        }
        $ccustomer = CashCustomer::create($data);
        return (new CashCustomerResource($ccustomer))->response()->setStatusCode(201);

        {/*}
        if(!isset($user->location_id)) {
            return response()->json(['message' => 'Invalid branch'], 400);
        }

        $data['location_id'] = $user->location_id;
        $ccustomer = CashCustomer::create($data);
        return (new CashCustomerResource($ccustomer))->response()->setStatusCode(201);
        */}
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

    public function documents()
    {
        return $this->hasMany(Document::class, 'customer_id');
    }

    public function deleteDocument($id, $type)
    {
        $customer = CashCustomer::findOrFail($id);
        $document = $customer->documents()->where('type', $type)->first();

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }

        $document->delete();
        return response()->json(['message' => 'Document deleted successfully']);
    }
}
