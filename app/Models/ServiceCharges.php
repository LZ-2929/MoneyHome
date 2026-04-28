<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceCharges extends Model
{
    protected $fillable = [
        'currency_id',
        'normal',
        'express',
        'wallet',
        'created_by',
        'updated_by',
    ];
}
