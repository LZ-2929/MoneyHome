<?php

use Carbon\Carbon;

if (!function_exists('convertToUtcRange')) {
  function convertToUtcRange($fromDate, $toDate, $timezone = null)
  {
    if (!$fromDate || !$toDate) {
      return [null, null];
    }

    $timezone = $timezone ?? config('app.timezone_display', 'Asia/Singapore');

    $fromUtc = Carbon::parse($fromDate, $timezone)->startOfDay()->utc();
    $toUtc   = Carbon::parse($toDate, $timezone)->endOfDay()->utc();

    return [$fromUtc, $toUtc];
  }
}

if (!function_exists('convertToUtc')) {
  function convertToUtc($date, $timezone = null)
  {
    if (!$date) return null;

    return Carbon::parse($date, $timezone)->utc();
  }
}