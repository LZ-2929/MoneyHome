<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\RemitsPayment;
use App\Models\Category;
use App\Models\User;

class Remits extends Model
{   
    use HasFactory;
    use SoftDeletes;

    protected $table = 'remits';

    protected $fillable = [
        'remit_type',
        'collection_type',
        'trans_origin',
        
        'customer_id',
        'customer_type',
        'customer_code',
        'customer_name',
        'customer_mobile_no',
        'customer_nationality_name',
        'customer_address',
        
        'customer_screening',
        'customer_screening_result_id',

        'buy_curr',
        'sell_curr',
        'useBase',
        'rate_exchange',
        'rate_conversion',

        'buy_amount',          // Add this field
        'sell_amount',     // Add this field

        'service_type',
        'service_fee',

        'total_amount',
        
        'beneficiary_id',
        'beneficiary_name',
        'beneficiary_address',
        'beneficiary_postal_code',
        'beneficiary_mobile_no',
        'beneficiary_country_id',

        'beneficiary_screening',
        'beneficiary_screening_result_id',

        'beneficiary_swiftcode_id',
        'beneficiary_swiftcode',

        'beneficiary_bank_name',
        'beneficiary_bank_branch',
        'beneficiary_bank_account_number',

        'purpose_id',
        'purpose',

        'posted',

        'payment_status',
        'payment_code',
        'payment_received_by',

        'beneficiary_screening_type_id',
        'beneficiary_screening_type',

        'beneficiary_relationship_id',
        'beneficiary_relationship',

        'beneficiary_source_of_fund_id',
        'beneficiary_source_of_fund',

        'remarks',

        'agent_id',
        'agent_rate',
        'agent_fee',
        'agent_amount',

        'created_by',
        'updated_by',

        'branch_id',
        'is_remit',
        'is_suspicious',
    ];    

    public function payment_details()
    {
        return $this->hasMany(RemitsPayment::class, 'remit_id', 'id');
    }

    public function sell_currency()
    {
        return $this->belongsTo(Category::class, 'sell_curr', 'id');
    }

    public function staff()
    {
        return $this->belongsTo(User::class, 'payment_received_by', 'id');
    }

}
