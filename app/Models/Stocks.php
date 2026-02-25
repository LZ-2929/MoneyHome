<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stocks extends Model
{
    use SoftDeletes;

    protected $table = 'stocks';

	protected $fillable = [
		'stock_code',
		'agent_id',
		'sell_curr',
		'sell_amount',
		'sell_rate',
		'buy_curr',
		'buy_amount',
		'buy_rate',
        'display_rate',
		'balance',
		'status',
		'created_by',
		'updated_by',
	];

	protected $casts = [
		'agent_id' => 'integer',
		'sell_curr' => 'integer',

        'status' => 'integer',

        'created_by' => 'integer',
		'updated_by' => 'integer',

		// decimals: keep as string to avoid float rounding issues
		'sell_amount' => 'decimal:8',
		'sell_rate' => 'decimal:10',

		'buy_curr' => 'integer',
        'buy_amount' => 'decimal:8',
		'buy_rate' => 'decimal:10',

        'balance' => 'decimal:8',
	];

}
