<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CurrencyRates extends Model
{   
    use SoftDeletes;
    
    protected $table = 'currency_rates';

    protected $fillable = [
        'markup_type', 
        'markup_value', 
        'math_type',
        'rate_xe',
        'rate_calc',
        'rate',
        'rate_exchange',
        'rate_conversion',        
        'use_xe',
        'active'       
    ];    

    protected $casts = [
        'active'   => 'boolean',
        'use_xe'   => 'boolean',
    ];
}
