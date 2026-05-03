<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CashCustomerResource extends JsonResource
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
            'customer_code' => $this->customer_code,
            'ic' => $this->ic,
            'name' => $this->name,
            'active' => $this->active,
            'dob' => $this->dob ? $this->dob->format('d-m-Y') : null,
            'doe' => $this->doe ? $this->doe->format('d-m-Y') : null,
            'nationality' => $this->nationality,
            'id_type' => $this->id_type,
            'id_type_code' => $this->identifierType ? $this->identifierType->code : null,
            'country' => $this->country,
            'postal_code' => $this->postal_code,
            'address' => $this->address,
            'address_2' => $this->address_2,
            'unit' => $this->unit,
            'telephone_no' => $this->telephone_no,
            'mobile_no' => $this->mobile_no,
            'MASType' => $this->MASType,
            'pendingRemarks' => $this->pendingRemarks,
            'employmentType' => $this->employmentType,
            'sourceOfIncome' => $this->sourceOfIncome,
            'occupation' => $this->occupation,
            'monthlyIncome' => $this->monthlyIncome,
            'companyName' => $this->companyName,
            'creditLimit' => $this->creditLimit,
            'employmentAddress' => $this->employmentAddress,
            'location_id' => $this->location_id,
            'location' => new LocationOptionResource($this->whenLoaded('location')),
            'created_at' => $this->created_at,
            'nricFront' => $this->nricFront,
            'nricBack' => $this->nricBack,
            'customerPhoto' => $this->customerPhoto,
            'momDocument' => $this->momDocument,
            'addressProof'=> $this->addressProof,
            'additionalDocs' => CashCustomerAdditionalDocumentResource::collection($this->whenLoaded('additionalDocs')),
            'documents' => DocumentResource::collection($this->whenLoaded('documents')),
            'beneficiaries' => CashCustomerBeneficiaryResource::collection($this->whenLoaded('beneficiaries')),
            'refType' => $this->refType,
            'refPoint' => $this->refPoint,
            'refMargin' => $this->refMargin,
            'refPerTransaction' => $this->refPerTransaction
        ];
    }
}
