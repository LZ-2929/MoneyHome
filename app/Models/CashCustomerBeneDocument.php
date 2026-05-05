<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CashCustomerBeneDocument extends Model
{
    protected $fillable = [
        'cash_customer_beneficiary_id',
        'path',
    ];
}
