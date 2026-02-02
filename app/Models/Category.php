<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Category extends Model
{   
    use SoftDeletes;

    protected $table = 'categories';

    protected $fillable = [
        'category',
        'code', 
        'name', 
        'description', 
        'active',
        'country_id',
        'is_true'       
    ];

    protected $casts = [
        'active'   => 'boolean',
        'is_true'  => 'boolean',
    ];

}
