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
        'contact_as_rep',
        'contactName',
        'contactIc',
        'contactNationality',
        'contactDob',
        'contactIdentifierType',
        'contactDoe',
        'contactPosition',
        'contactCountry',
        'contactAddress1',
        'contactAddress2',
        'contactPostalCode',
        'contactUnitNo',
        'contactPhoneNumber',
        'contactFax',
        'contactEmail',
        'location_id',
        'acraCopyFile',
        'companyMemorandumFile',
        'licenseCopyFile',
        'nricFront',
        'nricBack',
        'customerPhoto',
        'momDocument',
        'addressProof',
        'active',
        'refType',
        'refPoint',
        'refMargin',
        'refPerTransaction',
        'agent',
        'bank',
        'tradingType', 
        'masCustomerType',
        'repNotApplicable', 
        'contactNotApplicable',
        'notApplicableUnit',
        'agent_code'
    ];

    protected $casts = [
        'active' => 'boolean',
        'incorporateDate' => 'date',
        'validFrom' => 'date',
        'validTill' => 'date',
        'repDob' => 'date',
        'repDoe' => 'date',
        'contactDob' => 'date',
        'contactDoe' => 'date',
        'tradingType' => 'integer',
        'type' => 'integer',
        'masCustomerType' => 'integer',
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
