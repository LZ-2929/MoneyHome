<?php

namespace App\Http\Controllers;

use App\Services\XESyncService;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class XEApiController extends Controller
{
  public function syncCurrencies(Request $request, XESyncService $sync): JsonResponse
  {
    try {
      $currenciesResult  = $sync->syncToCategories();
      
      $ratesResult = $sync->syncAllRates();

      return response()->json([
        'ok' => true,
        'data' => [
            'currencies' => $currenciesResult,
            'rates' => $ratesResult,
        ],
      ]);
    } catch (\Throwable $e) {
      return response()->json([
        'ok' => false,
        'message' => $e->getMessage(),
      ], 500);
    }
  }

  public function syncAllRates(Request $request, XESyncService $sync): JsonResponse
  {
    try {
      $data = $sync->syncAllRates();

      return response()->json([
        'ok' => true,
        'data' => $data,
      ]);
    } catch (\Throwable $e) {
      return response()->json([
        'ok' => false,
        'message' => $e->getMessage(),
      ], 500);
    }
  }


}