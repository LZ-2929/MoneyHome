<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CorporateCustomerCreateRequest;
use App\Http\Requests\CorporateCustomerEditRequest;
use App\Http\Requests\CorporateCustomerListRequest;
use App\Http\Resources\CorporateCustomerResource;
use App\Models\CorporateCustomer;
use Illuminate\Http\Request;

class CorporateCustomerController extends Controller
{
    public function index(CorporateCustomerListRequest $request)
    {
        $r = CorporateCustomer::query()->with('location');
        
        $this->applySearchFilter($r, $request, 'nameQuery', ['name']);
        $this->applySearchFilter($r, $request, 'phoneQuery', ['phone1', 'phone2', 'mobile_no']);
        $this->applyGeneralFilter($r, $request);
        if(isset($request->locationQuery)) {
            $r->whereHas('location', function($q) use($request) {
                $q->where('name', 'like', "%{$request->locationQuery}%");
            });
        }
        $r->orderBy('id', 'desc');
        return CorporateCustomerResource::collection($r->paginate($request->pageSize));
    }

    public function store(CorporateCustomerCreateRequest $request)
    {
        $user = auth()->user();

        if (empty($user->location_id)) {
            return response()->json(['message' => 'Branch not found'], 400);
        }
        
        $request->merge(['location_id' => $user->location_id]);

        $data = $request->validated();

        if (!empty($data['validFrom'])) {
            $data['validFrom'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['validFrom'])->format('Y-m-d');
        }
        if (!empty($data['validTill'])) {
            $data['validTill'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['validTill'])->format('Y-m-d');
        }
        if (!empty($data['repDob'])) {
            $data['repDob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['repDob'])->format('Y-m-d');
        }
        if (!empty($data['repDoe'])) {
            $data['repDoe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['repDoe'])->format('Y-m-d');
        }
        if (!empty($data['incorporateDate'])) {
            $data['incorporateDate'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['incorporateDate'])->format('Y-m-d');
        }


        $data['location_id'] = $user->location_id;
        $ccustomer = CorporateCustomer::create($data);
        return (new CorporateCustomerResource($ccustomer))->response()->setStatusCode(201);
    }


    public function update(CorporateCustomerEditRequest $request, CorporateCustomer $corporateCustomer)
    {
        $data = $request->validated();
        $corporateCustomer->update($data);
        return response()->json(['data' => $corporateCustomer]);
    }

    // Fetch documents for a corporate customer
    public function getDocuments($id)
    {
        $customer = CorporateCustomer::with('documents')->findOrFail($id);
        return response()->json($customer->documents);
    }

    //Delete a specific document
    public function deleteDocument($id, $type)
    {
        $customer = CorporateCustomer::findOrFail($id);
        $document = $customer->documents()->where('type', $type)->first();

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }

        $document->delete();
        return response()->json(['message' => 'Document deleted successfully']);
    }

}
