<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CashCustomer extends Model
{
    protected $fillable = [
        'location_id',
        'customer_code',
        'ic',
        'name',
        'active',
        'dob',
        'doe',
        'nationality',
        'id_type',
        'country',
        'postal_code',
        'address',
        'address_2',
        'unit',
        'telephone_no',
        'mobile_no'
    ];

    protected $casts = [
        'active' => 'boolean',
        'dob' => 'date',
        'doe' => 'date',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
