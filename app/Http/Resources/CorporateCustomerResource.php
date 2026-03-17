<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CorporateCustomerResource extends JsonResource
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

            // General
            'customer_code' => $this->customer_code,
            'agent' => $this->agent,
            'bank' => $this->bank,
            'tradingType' => $this->tradingType,
            'masCustomerType' => $this->masCustomerType,

            // Company
            'name' => $this->name,
            'register_no' => $this->register_no,
            'type' => $this->type,
            'incorporateDate' => $this->incorporateDate ? $this->incorporateDate->format('d-m-Y') : null,
            'mc_license_no' => $this->mc_license_no,
            'issuingAuthority' => $this->issuingAuthority,
            'validFrom' => $this->validFrom ? $this->validFrom->format('d-m-Y') : null,
            'validTill' => $this->validTill ? $this->validTill->format('d-m-Y') : null,
            'country' => $this->country,
            'address' => $this->address,
            'address_2' => $this->address_2,
            'postal_code' => $this->postal_code,
            'unit' => $this->unit,
            'notApplicableUnit' => $this->notApplicableUnit,
            'phone1' => $this->phone1,
            'phone2' => $this->phone2,
            'mobile_no' => $this->mobile_no,
            'fax' => $this->fax,
            'email' => $this->email,
            'remarks' => $this->remarks,

            // Company Representative
            'repName' => $this->repName,
            'repIc' => $this->repIc,
            'repNationality' => $this->repNationality,
            'repDob' => $this->repDob ? $this->repDob->format('d-m-Y') : null,
            'repIdentifierType' => $this->repIdentifierType,
            'repDoe' => $this->repDoe ? $this->repDoe->format('d-m-Y') : null,
            'repPosition' => $this->repPosition,
            'repCountry' => $this->repCountry,
            'repAddress1' => $this->repAddress1,
            'repAddress2' => $this->repAddress2,
            'repPostalCode' => $this->repPostalCode,
            'repUnitNo' => $this->repUnitNo,
            'repNotApplicable' => $this->repNotApplicable,
            'repPhoneNumber' => $this->repPhoneNumber,
            'repFax' => $this->repFax,
            'repEmail' => $this->repEmail,

            // File uploads
            
            'acraCopyFile' => $this->acraCopyFile,
            'companyMemorandumFile' => $this->companyMemorandumFile,
            'licenseCopyFile' => $this->licenseCopyFile, 'nricFront' => $this->nricFront,
            'nricBack' => $this->nricBack,
            'customerPhoto' => $this->customerPhoto,
            'momDocument' => $this->momDocument,
            'addressProof'=> $this->addressProof,
            'additionalDocs' => CorporateCustomerAdditionalDocumentResource::collection($this->whenLoaded('additionalDocs')),

            'location_id' => $this->location_id,
            'location' => new LocationOptionResource($this->whenLoaded('location')),
            'created_at' => $this->created_at,

            // Include documents if loaded
            'documents' => DocumentResource::collection($this->whenLoaded('documents')),
            'beneficiaries' => CorporateCustomerBeneficiaryResource::collection($this->whenLoaded('beneficiaries')),
        ];
    }
}