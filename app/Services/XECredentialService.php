<?php

namespace App\Services;

use App\Models\SystemSetting;
use App\Models\Category;
use App\Models\CurrencyRates;

class XECredentialService
{
  public function apiId(): ?string
  {
    return SystemSetting::query()
      ->where('category', 'API_XE')
      ->where('sub_category', 'API_ID')
      ->value('value');
  }

  public function apiKey(): ?string
  {
    return SystemSetting::query()
      ->where('category', 'API_XE')
      ->where('sub_category', 'API_KEY')
      ->value('value');
  }

  public function baseCurrency(): ?string
  {
    return SystemSetting::query()
      ->where('category', 'BASE_CURRENCY')
      ->value('value');
  }

  public function allCurrencyCodes(): array
  {
    $baseCurrency = $this->baseCurrency();

    return Category::query()
      ->where('category', 'CURRENCY')
      ->where('is_true', 1)
      ->where('code', '!=', $baseCurrency)
      ->whereNull('deleted_at')   // if using SoftDeletes
      ->pluck('code')
      ->map(fn($c) => strtoupper(trim((string) $c)))
      ->filter(fn($c) => $c !== '')
      ->unique()
      ->values()
      ->all();
  }

  public function activeCurrencyRatesCodes(): array
  {
    $baseCurrency = $this->baseCurrency();

    return CurrencyRates::query()
      ->join('categories as c', 'c.id', '=', 'currency_rates.currency_id')
      ->where('currency_rates.active', true)
      ->where('c.category', 'CURRENCY')
      ->where('c.is_true', 1)
      ->where('c.code', '!=', $baseCurrency)
      ->distinct()
      ->pluck('c.code')
      ->map(fn($c) => strtoupper(trim((string)$c)))
      ->filter(fn($c) => $c !== '')
      ->unique()
      ->values()
      ->all();      
  }


}