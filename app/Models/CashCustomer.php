<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CashCustomer extends Model
{
    protected $fillable = [
        'customer_code',
        'name',
        'ic',
        'dob',
        'nationality',
        'id_type',
        'doe',
        'country',
        'address',
        'address_2',
        'postal_code',
        'unit',
        'telephone_no',
        'mobile_no',
        'MASType',
        'pendingRemarks',
        'employmentType',
        'sourceOfIncome',
        'occupation',
        'monthlyIncome',
        'companyName',
        'creditLimit',
        'employmentAddress',
        'location_id',
        'nricFront',
        'nricBack',
        'customerPhoto',
        'momDocument',
        'addressProof',
        'active',
        'refType',
        'refPoint',
        'refMargin',
        'refPerTransaction'
    ];


    protected $casts = [
        'active' => 'boolean',
        'dob' => 'date',
        'doe' => 'date',
        'MASType' => 'integer',
        'screeningType' => 'integer',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function documents()
    {
        return $this->hasMany(Document::class, 'customer_id');
    }

    public function beneficiaries()
    {
        return $this->hasMany(CashCustomerBeneficiary::class, 'cash_customer_id');
    }

    public function additionalDocs()
    {
        return $this->hasMany(CashCustomerAdditionalDocument::class, 'cash_customer_id');
    }

    public function identifierType()
    {
        return $this->belongsTo(Category::class, 'id_type');
    }
}
