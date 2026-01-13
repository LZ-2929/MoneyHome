<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemSetting extends Model
{

    protected $table = 'system_setting';

    protected $fillable = [
        'category',
        'sub_category',
        'value',
        'updated_by',
    ];

    protected $casts = [
        'value' => 'string',
    ];

}
