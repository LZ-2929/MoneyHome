<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class XEAPIService
{
  public function __construct(
    private XECredentialService $creds
  ) {}


  public function fetchCurrencies(): array
  {
    $id  = trim((string) $this->creds->apiId());
    $key = trim((string) $this->creds->apiKey());

    if ($id === '' || $key === '') {
      throw new \RuntimeException('XE API Credential not set in system_setting');
    }

    $response = Http::withBasicAuth($id, $key)
      ->timeout(30)
      ->get('https://xecdapi.xe.com/v1/currencies.json');

    if (!$response->successful()) {
      throw new \RuntimeException('XE API error: ' . $response->status() . ' ' . $response->body());
    }

    return $response->json();
  }


  public function fetchRates(): array
  {
    $amount = 1;
    $id  = trim((string) $this->creds->apiId());
    $key = trim((string) $this->creds->apiKey());
    $base_currency = trim((string) $this->creds->baseCurrency());

    if ($id === '' || $key === '') {
      throw new \RuntimeException('XE API Credential not set in system_setting');
    }

    if ($base_currency === '') {
      throw new \RuntimeException('BASE_CURRENCY not set in system_setting');
    }

    $codes = $this->creds->allCurrencyCodes();
    $codes = array_values(array_filter($codes, fn($c) => $c !== $base_currency));
    if (count($codes) === 0) {
      throw new \RuntimeException('No active currencies found to fetch rates for.');
    }
    $to = implode(',', $codes);


    $response = Http::withBasicAuth($id, $key)
      ->timeout(30)
      ->get('https://xecdapi.xe.com/v1/convert_from', [
        'from'   => strtoupper($base_currency),
        'to'     => $to,
        'amount' => $amount,
      ]);

    if (!$response->successful()) {
      throw new \RuntimeException(
        'XE API error: ' . $response->status() . ' ' . $response->body()
      );
    }

    return $response->json();
  }

  
  public function fetchForCurrencyRatesOnly(): array
  {
    $amount = 1;
    $id  = trim((string) $this->creds->apiId());
    $key = trim((string) $this->creds->apiKey());
    $base_currency = trim((string) $this->creds->baseCurrency());

    if ($id === '' || $key === '') {
      throw new \RuntimeException('XE API Credential not set in system_setting');
    }

    if ($base_currency === '') {
      throw new \RuntimeException('BASE_CURRENCY not set in system_setting');
    }

    $codes = $this->creds->activeCurrencyRatesCodes();
    $codes = array_values(array_filter($codes, fn($c) => $c !== $base_currency));
    if (count($codes) === 0) {
      throw new \RuntimeException('No active currencies found to fetch rates for.');
    }
    $to = implode(',', $codes);


    $response = Http::withBasicAuth($id, $key)
      ->timeout(30)
      ->get('https://xecdapi.xe.com/v1/convert_from', [
        'from'   => strtoupper($base_currency),
        'to'     => $to,
        'amount' => $amount,
      ]);

    if (!$response->successful()) {
      throw new \RuntimeException(
        'XE API error: ' . $response->status() . ' ' . $response->body()
      );
    }

    return $response->json();
  }

}
