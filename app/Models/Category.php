<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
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

}
