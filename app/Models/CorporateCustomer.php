<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CorporateCustomer extends Model
{
    protected $fillable = [
        'location_id',
        'customer_code',
        'name',
        'active',
        'register_no',
        'mc_license_no',
        'contact_person',
        'email',
        'mobile_no',
        'country',
        'postal_code',
        'address',
        'address_2',
        'unit',
        'telephone_no',
    ];

    protected $casts = [
        'active' => 'boolean',
    ];

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
