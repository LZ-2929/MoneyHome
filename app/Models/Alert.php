<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Model;

class Alert extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'nric',
        'nationality',
        'country',
        'type',
        'dob',
        'description',
        'list_type', 
    ];

    public function setDobAttribute($value)
    {
        if (empty($value)) {
            $this->attributes['dob'] = null;
            return;
        }
        try {
            $this->attributes['dob'] = \Carbon\Carbon::createFromFormat('d/m/Y', $value)->format('Y-m-d');
        } catch (\Exception $e) {
            $this->attributes['dob'] = null;
        }
    }
}