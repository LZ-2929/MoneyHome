<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CashCustomerAdditionalDocument extends Model
{
    protected $fillable = [
        'cash_customer_id',
        'path',
    ];
}
