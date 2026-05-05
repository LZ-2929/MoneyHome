<?php

namespace App\Http\Controllers;

use App\Exports\CashCustomerExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\CashCustomerCreateRequest;
use App\Http\Requests\CashCustomerEditRequest;
use App\Http\Requests\CashCustomerListRequest;
use App\Http\Resources\CashCustomerResource;
use App\Http\Resources\CashCustomerBeneficiaryResource;
use Illuminate\Support\Facades\DB;
use App\Models\CashCustomer;
use App\Models\CashCustomerAdditionalDocument;
use App\Models\CashCustomerBeneDocument;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\Request;

class CashCustomerController extends Controller
{
    public function index(CashCustomerListRequest $request)
    {
        $r = CashCustomer::query()->with(['location', 'additionalDocs', 'identifierType']);
        
        $this->applySearchFilter($r, $request, 'nameQuery', ['name']);
        $this->applySearchFilter($r, $request, 'phoneQuery', ['telephone_no', 'mobile_no']);
        $this->applySearchFilter($r, $request, 'nricQuery', ['ic']);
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

        if (empty($user->location_id)) {
            return response()->json(['message' => 'Branch not found'], 400);
        }

        $data['location_id'] = $user->location_id;

        if (!empty($data['dob'])) {
            $data['dob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['dob'])->format('Y-m-d');
        }else {
            $data['dob'] = null;
        }

        if (!empty($data['doe'])) {
            $data['doe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['doe'])->format('Y-m-d');
        } else {
            $data['doe'] = null;
        }

        return DB::transaction(function () use ($data, $request) {
            $customer = CashCustomer::create($data);

            if (isset($request->beneficiaries)) {
                foreach ($request->beneficiaries as $beneData) {
                    $customer->beneficiaries()->create($beneData);
                }
            }

            $singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof'];
            // Single files
            foreach ($singleFiles as $field) {
                if ($request->hasFile($field)) {
                    $file = $request->file($field);
                    $filename = $field.".".$file->getClientOriginalExtension();
                    $customer->$field = $file->storeAs("cash_customer/{$customer->id}", $filename,'public');
                    $customer->save(); 
                }
            }

            if ($request->hasFile('additionalDocs')) {
                foreach ($request->file('additionalDocs') as $index => $file) {
                    $filename = "additionalDocs_".uniqid().".".$file->getClientOriginalExtension();
                    CashCustomerAdditionalDocument::create(['cash_customer_id' => $customer->id, 'path' => $file->storeAs("cash_customer/{$customer->id}", $filename, 'public')]);
                }
            }

            $customer->load('beneficiaries');
            return (new CashCustomerResource($customer))
                ->response()
                ->setStatusCode(201);
        });
    }

    public function update(CashCustomerEditRequest $request, CashCustomer $cashCustomer)
    {
        $data = $request->validated();

        // Convert dates if provided
        if (!empty($data['dob'])) {
            $data['dob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['dob'])->format('Y-m-d');
        } else {
            $data['dob'] = null;
        }
        if (!empty($data['doe'])) {
            $data['doe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['doe'])->format('Y-m-d');
        } else {
            $data['doe'] = null;
        }

        // Update customer fields
        $cashCustomer->update($data);

        $singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof'];
        foreach ($singleFiles as $field) {
            // new file uploaded
            if ($request->hasFile($field)) {
                // delete old file if exists
                if ($cashCustomer->$field && Storage::disk('public')->exists($cashCustomer->$field)) {
                    Storage::disk('public')->delete($cashCustomer->$field);
                }

                $file = $request->file($field);
                $filename = $field.'.'.$file->getClientOriginalExtension();

                $path = $file->storeAs(
                    "cash_customer/{$cashCustomer->id}",
                    $filename,
                    'public'
                );

                $cashCustomer->$field = $path;
            }

            if($request->{$field . '_delete'} == true) {
                if ($cashCustomer->$field && Storage::disk('public')->exists($cashCustomer->$field)) {
                    Storage::disk('public')->delete($cashCustomer->$field);
                }
                $cashCustomer->$field = null;
                $cashCustomer->save();
            }
        }
        $cashCustomer->save();

        if($request->exists('existingAddtionalDocs') || $request->exists('additionalDocs_delete')) {
            $addDocs = CashCustomerAdditionalDocument::where('cash_customer_id', $cashCustomer->id)->get();
            foreach($addDocs as $doc) {
                if(!in_array($doc->path, $request->existingAddtionalDocs ?? [])) {
                    if (Storage::disk('public')->exists($doc->path)) {
                            Storage::disk('public')->delete($doc->path);
                    }
                    $doc->delete();
                }
            }
        }

        if ($request->hasFile('additionalDocs')) {
            foreach ($request->file('additionalDocs') as $file) {
                $filename = "additionalDocs_".uniqid().'.'.$file->getClientOriginalName();

                $path = $file->storeAs(
                    "cash_customer/{$cashCustomer->id}",
                    $filename,
                    'public'
                );

                CashCustomerAdditionalDocument::create([
                    'cash_customer_id' => $cashCustomer->id,
                    'path' => $path
                ]);
            }
        }


        //Handle beneficiaries only if provided
        if (!empty($data['beneficiaries'])) {
            foreach ($data['beneficiaries'] as $beneData) {
                if (!empty($beneData['id'])) {
                    // Update existing beneficiary
                    $beneficiary = $cashCustomer->beneficiaries()->find($beneData['id']);
                    if ($beneficiary) {
                        if (!empty($beneData['_delete'])) {
                            // Delete beneficiary if flagged
                            $beneficiary->delete();
                        } else {
                            $beneficiary->update($beneData);
                        }
                    }
                } else {
                    // Create new beneficiary
                    $cashCustomer->beneficiaries()->create($beneData);
                }
            }
        }

        return (new CashCustomerResource($cashCustomer->load('beneficiaries')))
            ->response()
            ->setStatusCode(200);
    }

    public function saveBeneficiary(Request $request, CashCustomer $cashCustomer)
    {
        $data = $request->validate([
            'id' => 'nullable|integer|exists:cash_customer_beneficiaries,id',
            'name' => 'required|string|max:255',
            'mobile_no' => 'required|string|max:50',
            'country' => 'nullable|integer',
            'address' => 'nullable|string|max:255',
            'postalCode' => 'nullable|string|max:20',
            'bankName' => 'nullable|string|max:255',
            'bankAccountNumber' => 'nullable|string|max:50',
            'swiftCode' => 'nullable|integer',
            'bankBranch' => 'nullable|string|max:255',
            'relationship' => 'nullable|integer',
            'sourceOfFund' => 'nullable|string|max:255',
            'screeningType' => 'nullable|in:0,1',
            'documents.*'=> 'nullable|file|mimes:jpeg,png,jpg,gif,svg,pdf|max:5120',
        ]);

        // Force cast screeningType to integer before saving
        if (isset($data['screeningType'])) {
            $data['screeningType'] = (int) $data['screeningType'];
        }

        if (!empty($data['id'])) {
            // Update existing beneficiary
            $beneficiary = $cashCustomer->beneficiaries()->find($data['id']);
            if ($beneficiary) {
                if($request->exists('existingDocuments') || $request->exists('documents_delete') && $request->user()->hasAnyRole(['Superadmin','Manager'])) {
                    $docs = CashCustomerBeneDocument::where('cash_customer_beneficiary_id', $beneficiary->id)->get();
                    foreach($docs as $doc) {
                        if(!in_array($doc->path, $request->existingDocuments ?? [])) {
                            if (Storage::disk('public')->exists($doc->path)) {
                                    Storage::disk('public')->delete($doc->path);
                            }
                            $doc->delete();
                        }
                    }
                }
                $beneficiary->update($data);
            }
        } else {
            // Create new beneficiary
            $beneficiary = $cashCustomer->beneficiaries()->create($data);
        }

        if ($request->hasFile('documents') && $request->user()->hasAnyRole(['Superadmin','Manager'])) {
            foreach ($request->file('documents') as $file) {
                $filename = "cashBeneDocs_".uniqid().'.'.$file->getClientOriginalName();

                $path = $file->storeAs(
                    "cash_customer/{$cashCustomer->id}/bene/{$beneficiary->id}",
                    $filename,
                    'public'
                );

                CashCustomerBeneDocument::create([
                    'cash_customer_beneficiary_id' => $beneficiary->id,
                    'path' => $path
                ]);
            }
        }

        $cashCustomer->load('beneficiaries');
        $cashCustomer->load('beneficiaries.documents');
        return new CashCustomerResource($cashCustomer);

    }

    public function deleteBeneficiary(CashCustomer $cashCustomer, $beneId)
    {
        $beneficiary = $cashCustomer->beneficiaries()->findOrFail($beneId);
        $beneficiary->documents()->delete();
        $beneficiary->delete();

        $cashCustomer->load('beneficiaries');
        $cashCustomer->load('beneficiaries.documents');
        return new CashCustomerResource($cashCustomer);
    }

    public function show(CashCustomer $cashCustomer)
    {
        $cashCustomer->load('beneficiaries');
        $cashCustomer->load('beneficiaries.documents');
        $cashCustomer->load('additionalDocs');
        return new CashCustomerResource($cashCustomer);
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
    
    public function exportExcel()
    {
        return Excel::download(
            new CashCustomerExport,
            'CashCustomer.xlsx'
        );
    }

}
