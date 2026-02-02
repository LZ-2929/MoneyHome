<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Location extends Model
{
    use SoftDeletes;

    protected $table = 'locations';

    protected $fillable = [
        'location_code',
        'name',
        'address',
        'postal_code',
        'phone',
        'fax',
        'active'
    ];

    protected $casts = [
        'active'   => 'boolean',
    ];

}
