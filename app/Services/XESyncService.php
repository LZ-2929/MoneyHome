<?php

namespace App\Services;

use App\Models\Category;
use App\Models\SystemSetting;
use Illuminate\Support\Facades\DB;

class XESyncService
{
  public function __construct(
    private XEAPIService $xe,
    private XECredentialService $xeCredentialService
  ) {}

  /**
   * Sync XE currencies into categories table (category = 'CURRENCY')
   * Returns: ['inserted' => int, 'updated' => int, 'skipped' => int]
   */
  public function syncToCategories(): array
  {
    $json = $this->xe->fetchCurrencies();

    $currencies = $json['currencies'] ?? [];
    if (!is_array($currencies)) {
      throw new \RuntimeException('Invalid XE currencies response');
    }

    $inserted = 0;
    $updated = 0;
    $skipped = 0;

    DB::transaction(function () use ($currencies, &$inserted, &$updated, &$skipped) {
      foreach ($currencies as $row) {
        $iso = strtoupper(trim((string)($row['iso'] ?? '')));
        $name = trim((string)($row['currency_name'] ?? ''));
        $isObsolete = (bool)($row['is_obsolete'] ?? false);

        if ($iso === '' || $name === '') {
          $skipped++;
          continue;
        }

        $existing = Category::query()
          ->where('category', 'CURRENCY')
          ->where('code', $iso)
          ->first();

        $desc = $name . ($isObsolete ? ' OBSOLETE' : "");

        $payload = [
          'code' => $iso,
          'name' => $name,
          'description' => $desc,
          'active' => 0,
          'is_true' => 1,   //to make sure it is from XE 
        ];

        if ($existing) {
          $existing->fill($payload);
          $existing->updated_by = auth()->id() ?? null; // if running from scheduler, it will be null (ok)
          $existing->save();
          $updated++;
        } else {
          Category::query()->create([
            'category' => 'CURRENCY',
            'code' => $iso,
            ...$payload,
            'created_by' => auth()->id() ?? null,
            'updated_by' => auth()->id() ?? null,
          ]);
          $inserted++;
        }
      }
    });

    return compact('inserted', 'updated', 'skipped');
  }

  public function syncCurrencyRates(): array
  {
    $json = $this->xe->fetchForCurrencyRatesOnly();

    $to = $json['to'] ?? null;
    if (!is_array($to)) {
      throw new \RuntimeException('Invalid XE response: missing "to" array.');
    }

    // Build map: CODE => RATE (as string for precision)
    $rateMap = [];
    foreach ($to as $r) {
      $code = strtoupper(trim((string)($r['quotecurrency'] ?? '')));
      $mid  = $r['mid'] ?? null;

      if ($code === '' || $mid === null) {
        continue;
      }

      $rateMap[$code] = (string)$mid;
    }

    if (!$rateMap) {
      throw new \RuntimeException('XE returned empty rates.');
    }

    // Only update currencies that are "true"
    $trueCodes = Category::query()
      ->where('category', 'CURRENCY')
      ->where('is_true', 1)
      ->whereNull('deleted_at')
      ->pluck('code')
      ->map(fn($c) => strtoupper(trim((string)$c)))
      ->filter(fn($c) => $c !== '')
      ->unique()
      ->values()
      ->all();

    $now = now();
    $updated = 0;

    \DB::transaction(function () use ($trueCodes, $rateMap, $now, &$updated) {
      foreach ($trueCodes as $code) {
        if (!isset($rateMap[$code])) {
          continue;
        }

        $aff = Category::query()
          ->where('category', 'CURRENCY')
          ->where('is_true', 1)
          ->whereNull('deleted_at')
          ->where('code', $code)
          ->update([
            'description' => $rateMap[$code],
            'updated_at' => $now,
          ]);

        $updated += (int)$aff;
      }
    });

    // Update the SYNC_TIME in system_setting after sync is complete
    SystemSetting::query()->updateOrInsert(
        ['category' => 'API_XE', 'sub_category' => 'SYNC_TIME'],
        ['value' => now()->format('Y-m-d H:i:s'), 'updated_at' => now()]
    );
        
    return [
      'rates_received' => count($rateMap),
      'true_codes' => count($trueCodes),
      'rows_updated' => $updated,
    ];    
    
  }

  public function syncAllRates(): array
  {
    $json = $this->xe->fetchRates();

    $to = $json['to'] ?? null;
    if (!is_array($to)) {
      throw new \RuntimeException('Invalid XE response: missing "to" array.');
    }

    // Build map: CODE => RATE (as string for precision)
    $rateMap = [];
    foreach ($to as $r) {
      $code = strtoupper(trim((string)($r['quotecurrency'] ?? '')));
      $mid  = $r['mid'] ?? null;

      if ($code === '' || $mid === null) {
        continue;
      }

      $rateMap[$code] = (string)$mid;
    }

    if (!$rateMap) {
      throw new \RuntimeException('XE returned empty rates.');
    }

    // Update BASE_CURRENCY category description to 1
    $baseCurrency = $this->xeCredentialService->baseCurrency();
    Category::query()
      ->where('category', 'CURRENCY')
      ->where('code', $baseCurrency)
      ->update([
        'description' => '1',  // Set description to 1 for BASE_CURRENCY
      ]);

    // Only update currencies that are "true"
    $trueCodes = Category::query()
      ->where('category', 'CURRENCY')
      ->where('is_true', 1)
      ->whereNull('deleted_at')
      ->pluck('code')
      ->map(fn($c) => strtoupper(trim((string)$c)))
      ->filter(fn($c) => $c !== '')
      ->unique()
      ->values()
      ->all();

    $now = now();
    $updated = 0;

    \DB::transaction(function () use ($trueCodes, $rateMap, $now, &$updated) {
      foreach ($trueCodes as $code) {
        if (!isset($rateMap[$code])) {
          continue;
        }

        $aff = Category::query()
          ->where('category', 'CURRENCY')
          ->where('is_true', 1)
          ->whereNull('deleted_at')
          ->where('code', $code)
          ->update([
            'description' => $rateMap[$code],
            'updated_at' => $now,
          ]);

        $updated += (int)$aff;
      }
    });

    return [
      'rates_received' => count($rateMap),
      'true_codes' => count($trueCodes),
      'rows_updated' => $updated,
    ];    
    
  }

}
