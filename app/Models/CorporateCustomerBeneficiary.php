<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CorporateCustomerBeneficiary extends Model
{
    protected $fillable = [
        'corporate_customer_id','beneType','name','mobile_no','country','address',
        'postalCode','bankName','swiftCode','bankBranch','bankAccountNumber',
        'relationship','sourceOfFund','screeningType'
    ];
    
    protected $casts = [
        'screeningType' => 'integer',
    ];

    public function customer()
    {
        return $this->belongsTo(CorporateCustomer::class, 'corporate_customer_id');
    }
}