<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CorporateCustomerCreateRequest;
use App\Http\Requests\CorporateCustomerEditRequest;
use App\Http\Requests\CorporateCustomerListRequest;
use App\Http\Resources\CorporateCustomerResource;
use App\Http\Resources\CorporateCustomerBeneficiaryResource;
use App\Models\CorporateCustomer;
use App\Models\CorporateCustomerAdditionalDocument;
use App\Models\CorporateCustomerBeneDocument;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CorporateCustomerController extends Controller
{
    public function index(CorporateCustomerListRequest $request)
    {
        $r = CorporateCustomer::query()->with(['location', 'additionalDocs']);
        
        $this->applySearchFilter($r, $request, 'nameQuery', ['name']);
        $this->applySearchFilter($r, $request, 'phoneQuery', ['phone1', 'phone2']);
        $this->applyGeneralFilter($r, $request);
        if(isset($request->locationQuery)) {
            $r->whereHas('location', function($q) use($request) {
                $q->where('name', 'like', "%{$request->locationQuery}%");
            });
        }

        if(isset($request->type) && $request->type !== 'all') {
            $r->where($request->type, true);
        }

        $r->orderBy('id', 'desc');
        return CorporateCustomerResource::collection($r->paginate($request->pageSize))->additional([
                    'meta' => [
                        'db_total' => CorporateCustomer::count(),
                    ]
                ]);
    }

    public function store(CorporateCustomerCreateRequest $request)
    {
        $data = $request->validated();
        $user = auth()->user();

        if (empty($user->location_id)) {
            return response()->json(['message' => 'Branch not found'], 400);
        }

        $data['location_id'] = $user->location_id;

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


        return DB::transaction(function () use ($data, $request) {
            $customer = CorporateCustomer::create($data);

            if (isset($request->beneficiaries)) {
                foreach ($request->beneficiaries as $beneData) {
                    $customer->beneficiaries()->create($beneData);
                }
            }

            $singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof', 'acraCopyFile', 'companyMemorandumFile', 'licenseCopyFile'];
            // Single files
            foreach ($singleFiles as $field) {
                if ($request->hasFile($field)) {
                    $file = $request->file($field);
                    $filename = $field.".".$file->getClientOriginalExtension();
                    $customer->$field = $file->storeAs("corporate_customer/{$customer->id}", $filename,'public');
                    $customer->save(); 
                }
            }

            if ($request->hasFile('additionalDocs')) {
                foreach ($request->file('additionalDocs') as $index => $file) {
                    $filename = "additionalDocs_".uniqid().".".$file->getClientOriginalExtension();
                    CorporateCustomerAdditionalDocument::create(['corporate_customer_id' => $customer->id, 'path' => $file->storeAs("corporate_customer/{$customer->id}", $filename, 'public')]);
                }
            }

            $customer->load('beneficiaries');
            return (new CorporateCustomerResource($customer))
                ->response()
                ->setStatusCode(201);
        });
    }


    public function update(CorporateCustomerEditRequest $request, CorporateCustomer $corporateCustomer)
    {
        $data = $request->validated();

        if (!empty($data['validFrom'])) {
            $data['validFrom'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['validFrom'])->format('Y-m-d');
        } else {
            $data['validFrom'] = null;
        }

        if (!empty($data['validTill'])) {
            $data['validTill'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['validTill'])->format('Y-m-d');
        } else {
            $data['validTill'] = null;
        }

        if (!empty($data['repDob'])) {
            $data['repDob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['repDob'])->format('Y-m-d');
        
        } else {
            $data['repDob'] = null;
        }

        if (!empty($data['repDoe'])) {
            $data['repDoe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['repDoe'])->format('Y-m-d');
        } else {
            $data['repDoe'] = null;
        }

        if (!empty($data['contactDob'])) {
            $data['contactDob'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['contactDob'])->format('Y-m-d');
        
        } else {
            $data['contactDob'] = null;
        }

        if (!empty($data['contactDoe'])) {
            $data['contactDoe'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['contactDoe'])->format('Y-m-d');
        } else {
            $data['contactDoe'] = null;
        }

        if (!empty($data['incorporateDate'])) {
            $data['incorporateDate'] = \Carbon\Carbon::createFromFormat('d-m-Y', $data['incorporateDate'])->format('Y-m-d');
        } else {
            $data['incorporateDate'] = null;
        }

        $corporateCustomer->update($data);

        $singleFiles = ['nricFront', 'nricBack', 'customerPhoto', 'momDocument', 'addressProof', 'acraCopyFile', 'companyMemorandumFile', 'licenseCopyFile'];
        foreach ($singleFiles as $field) {
            // new file uploaded
            if ($request->hasFile($field)) {
                // delete old file if exists
                if ($corporateCustomer->$field && Storage::disk('public')->exists($corporateCustomer->$field)) {
                    Storage::disk('public')->delete($corporateCustomer->$field);
                }

                $file = $request->file($field);
                $filename = $field.'.'.$file->getClientOriginalExtension();

                $path = $file->storeAs(
                    "corporate_customer/{$corporateCustomer->id}",
                    $filename,
                    'public'
                );

                $corporateCustomer->$field = $path;
            }

            if($request->{$field . '_delete'} == true) {
                if ($corporateCustomer->$field && Storage::disk('public')->exists($corporateCustomer->$field)) {
                    Storage::disk('public')->delete($corporateCustomer->$field);
                }
                $corporateCustomer->$field = null;
                $corporateCustomer->save();
            }
        }
        $corporateCustomer->save();

        if($request->exists('existingAddtionalDocs') || $request->exists('additionalDocs_delete')) {
            $addDocs = CorporateCustomerAdditionalDocument::where('corporate_customer_id', $corporateCustomer->id)->get();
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
                    "corporate_customer/{$corporateCustomer->id}",
                    $filename,
                    'public'
                );

                CorporateCustomerAdditionalDocument::create([
                    'corporate_customer_id' => $corporateCustomer->id,
                    'path' => $path
                ]);
            }
        }

        //Handle beneficiaries only if provided
        if (!empty($data['beneficiaries'])) {
            foreach ($data['beneficiaries'] as $beneData) {
                if (!empty($beneData['id'])) {
                    $beneficiary = $corporateCustomer->beneficiaries()->find($beneData['id']);
                    if ($beneficiary) {
                        if (!empty($beneData['_delete'])) {
                            $beneficiary->delete();
                        } else {
                            $beneficiary->update($beneData);
                        }
                    }
                } else {
                    $corporateCustomer->beneficiaries()->create($beneData);
                }
            }
        }

        return (new CorporateCustomerResource($corporateCustomer->load('beneficiaries')))
            ->response()
            ->setStatusCode(200);
    }

    public function saveBeneficiary(Request $request, CorporateCustomer $corporateCustomer)
    {
        $data = $request->validate([
            'id' => 'nullable|integer|exists:corporate_customer_beneficiaries,id',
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


        if (!empty($data['id'])) {
            // Update existing beneficiary
            $beneficiary = $corporateCustomer->beneficiaries()->find($data['id']);
            if ($beneficiary) {
                if($request->exists('existingDocuments') || $request->exists('documents_delete') && $request->user()->hasAnyRole(['Superadmin','Manager'])) {
                    $docs = CorporateCustomerBeneDocument::where('corporate_customer_beneficiary_id', $beneficiary->id)->get();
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
            $beneficiary = $corporateCustomer->beneficiaries()->create($data);
        }

        if ($request->hasFile('documents') && $request->user()->hasAnyRole(['Superadmin','Manager'])) {
            foreach ($request->file('documents') as $file) {
                $filename = "corporateBeneDocs_".uniqid().'.'.$file->getClientOriginalName();

                $path = $file->storeAs(
                    "corporate_customer/{$corporateCustomer->id}/bene/{$beneficiary->id}",
                    $filename,
                    'public'
                );

                CorporateCustomerBeneDocument::create([
                    'corporate_customer_beneficiary_id' => $beneficiary->id,
                    'path' => $path
                ]);
            }
        }

        $corporateCustomer->load('beneficiaries');
        $corporateCustomer->load('beneficiaries.documents');
        return new CorporateCustomerResource($corporateCustomer);

    }

    public function deleteBeneficiary(CorporateCustomer $corporateCustomer, $beneId)
    {
        $beneficiary = $corporateCustomer->beneficiaries()->findOrFail($beneId);
        $beneficiary->documents()->delete();
        $beneficiary->delete();

        $corporateCustomer->load('beneficiaries');
        $corporateCustomer->load('beneficiaries.documents');
        return new CorporateCustomerResource($corporateCustomer);
    }

    public function show(CorporateCustomer $corporateCustomer)
    {
        $corporateCustomer->load('beneficiaries');
        $corporateCustomer->load('beneficiaries.documents');
        $corporateCustomer->load('additionalDocs');
        return new CorporateCustomerResource($corporateCustomer);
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
