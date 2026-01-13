<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanyProfile extends Model
{

    protected $table = 'company_profile';

    protected $fillable = [
        'company_name',
        'address',
        'address2',
        'postal_code',
        'country',
        'email',
        'url',
        'business_reg_no',
        'license_no',
        'updated_by',
    ];
    
}
