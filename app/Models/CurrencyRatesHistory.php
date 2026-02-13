<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CurrencyRatesHistory extends Model
{
    protected $table = 'currency_rates_history';

    protected $primaryKey = 'id';

    protected $fillable = [
        'markup_type', 
        'markup_value', 
        'math_type',
        'rate_xe',
        'rate_calc',
        'rate',
        'use_xe',
        'active'       
    ];    

    protected $casts = [
        'active'   => 'boolean',
        'use_xe'   => 'boolean',
    ];

}
