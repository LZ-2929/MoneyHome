<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CorporateCustomerBeneDocument extends Model
{
    protected $fillable = [
        'corporate_customer_beneficiary_id',
        'path',
    ];
}
