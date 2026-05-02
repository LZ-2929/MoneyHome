<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Screening extends Model
{
  use SoftDeletes;

  protected $table = 'screenings';

  protected $fillable = [
    'screening_type_id',
    'customer_type',
    'entity_id',
    'entity_name',
    'entity_dob',
    'entity_identifier',
    'entity_ic',
    'entity_address',
    'entity_country_code',
    'entity_nationality_code',
    'entity_bank_name',
    'entity_bank_account',

    'is_bene',
    'is_manual',
    'remit_id',

    'category',
    'score_min',
    'score_match',
    'score_max',

    'country_id',
    'country_name',

    'request_payload',
    'response_payload',
    'screened_at',
    'result_text',
    'provider',

    'status',
    'error_message',

    'approved_status',
    'approved_dt',
    'approved_by',

    'created_by',
    'updated_by',
  ];

  protected $casts = [
    'screening_type_id' => 'integer',
    'customer_type' => 'integer',
    'entity_id' => 'integer',
    'entity_dob' => 'date',

    'is_bene' => 'boolean',
    'is_manual' => 'boolean',
    'remit_id' => 'integer',

    'score_min' => 'decimal:2',
    'score_match' => 'decimal:2',
    'score_max' => 'decimal:2',

    'country_id' => 'integer',

    'request_payload' => 'array',
    'response_payload' => 'array',
    'screened_at' => 'datetime',

    'status' => 'integer',

    'approved_status' => 'integer',
    'approved_dt' => 'datetime',
    'approved_by' => 'integer',

    'created_by' => 'integer',
    'updated_by' => 'integer',
  ];

  public const STATUS_PENDING = 0;
  public const STATUS_SUCCESS = 1;
  public const STATUS_FAILED = 2;

  public const APPROVAL_NEW = 0;
  public const APPROVAL_APPROVED = 1;
  public const APPROVAL_REJECTED = 2;

  public function remit()
  {
    return $this->belongsTo(Remits::class, 'remit_id');
  }

  public function approvedBy()
  {
    return $this->belongsTo(User::class, 'approved_by');
  }

  public function createdBy()
  {
    return $this->belongsTo(User::class, 'created_by');
  }

  public function updatedBy()
  {
    return $this->belongsTo(User::class, 'updated_by');
  }
}
