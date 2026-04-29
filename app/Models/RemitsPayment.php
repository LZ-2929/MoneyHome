<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class RemitsPayment extends Model
{   
    use HasFactory;
    use SoftDeletes;

    protected $table = 'remits_payment';

    protected $fillable = [
        "remit_id",
        "row_no",
        "settlement_id", //category for SETTLEMENT
        "paid_amount",
        "paid_status",
        "paid_mode",
        "created_by",
        "updated_by",
    ];
}
