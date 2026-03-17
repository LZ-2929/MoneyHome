<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CorporateCustomer extends Model
{
    protected $fillable = [
        'customer_code',
        'name',
        'register_no',
        'type',
        'incorporateDate',
        'mc_license_no',
        'issuingAuthority',
        'validFrom',
        'validTill',
        'country',
        'address',
        'address_2',
        'postal_code',
        'unit',
        'phone1',
        'phone2',
        'mobile_no',
        'fax',
        'email',
        'remarks',
        'repName',
        'repIc',
        'repNationality',
        'repDob',
        'repIdentifierType',
        'repDoe',
        'repPosition',
        'repCountry',
        'repAddress1',
        'repAddress2',
        'repPostalCode',
        'repUnitNo',
        'repPhoneNumber',
        'repFax',
        'repEmail',
        'location_id',
        'acraCopyFile',
        'companyMemorandumFile',
        'licenseCopyFile',
        'nricFront',
        'nricBack',
        'customerPhoto',
        'momDocument',
        'addressProof'
    ];

    protected $casts = [
        'active' => 'boolean',
        'incorporateDate' => 'date',
        'validFrom' => 'date',
        'validTill' => 'date',
        'repDob' => 'date',
        'repDoe' => 'date',
    ];

    public function documents()
    {
        return $this->hasMany(Document::class, 'customer_id');
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function beneficiaries()
    {
        return $this->hasMany(CorporateCustomerBeneficiary::class, 'corporate_customer_id');
    }

    public function additionalDocs()
    {
        return $this->hasMany(CorporateCustomerAdditionalDocument::class, 'corporate_customer_id');
    }
}
