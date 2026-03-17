<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CorporateCustomerAdditionalDocument extends Model
{
    protected $fillable = [
        'corporate_customer_id',
        'path',
    ];
}
