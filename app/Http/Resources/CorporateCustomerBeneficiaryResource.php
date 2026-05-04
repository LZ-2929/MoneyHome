<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CorporateCustomerBeneficiaryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'beneType' => $this->beneType,
            'name' => $this->name,
            'mobile_no' => $this->mobile_no,
            'country' => $this->country,
            'address' => $this->address,
            'postalCode' => $this->postalCode,
            'bankName' => $this->bankName,
            'swiftCode' => $this->swiftCode,
            'bankBranch' => $this->bankBranch,
            'bankAccountNumber' => $this->bankAccountNumber,
            'relationship' => $this->relationship,
            'sourceOfFund' => $this->sourceOfFund,
            'screeningType' =>$this->screeningType,
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at?->format('Y-m-d H:i:s'),
            'documents' => CorporateCustomerBeneDocumentResource::collection($this->whenLoaded('documents')),
        ];
    }
}

