<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Stocks extends Model
{
    use SoftDeletes;

    protected $table = 'stocks';

		protected $fillable = [
			'purchased_date',
			'stock_code',
			'agent_id',
			'sell_curr',
			'sell_amount',
			'sell_rate',
			'buy_curr',
			'buy_amount',
			'buy_rate',
			'rate_exchange',
			'rate_conversion',
			'display_rate',
			'balance',
			'status',
			'created_by',
			'updated_by',
		];

		protected $casts = [
			'purchased_date' => 'date',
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
			'rate_exchange' => 'decimal:10',
			'rate_conversion' => 'decimal:10',

			'balance' => 'decimal:8',
		];

		public function buyCurrency()
		{
			return $this->belongsTo(Category::class, 'buy_curr');
		}

		public function sellCurrency()
		{
			return $this->belongsTo(Category::class, 'sell_curr');
		}

		public function agent()
		{
			return $this->belongsTo(\App\Models\CorporateCustomer::class, 'agent_id');
		}

}
