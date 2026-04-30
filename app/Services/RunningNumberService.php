<?php

namespace App\Services;

use App\Models\RunningNumber;
use Illuminate\Support\Facades\DB;

class RunningNumberService
{
  public static function generate(string $type, string $prefix, int $padding = 4): string
  {
    $period = date('ymd');

    return DB::transaction(function () use ($type, $prefix, $period, $padding) {
      $row = RunningNumber::where('type', $type)
        ->where('prefix', $prefix)
        ->where('period', $period)
        ->lockForUpdate()
        ->first();

      if (!$row) {
        $row = RunningNumber::create([
          'type' => $type,
          'prefix' => $prefix,
          'period' => $period,
          'current_no' => 0,
        ]);
      }

      $max = pow(10, $padding) - 1;

      if ($row->current_no > $max) {
        throw new \Exception("Daily running number limit exceeded for {$type} {$prefix}");
      }

      $row->current_no++;
      $row->save();


      return $prefix . $period . str_pad($row->current_no, $padding, '0', STR_PAD_LEFT);
    });
  }

}