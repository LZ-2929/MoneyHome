<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Stocks;
use App\Models\Category;
use App\Models\SystemSetting;
use Illuminate\Support\Facades\DB;

class StockController extends Controller
{
    /** 
     * SUMMARY ALL STOCK TO BASE
     * **/
    public function summaryOpenStock(Request $request)
    {
        $baseCurrencyCode = SystemSetting::where('category', 'BASE_CURRENCY')
            ->value('value') ?? 'SGD';

        $agent   = $request->query('agent');
        $buyCurr = $request->query('currency');

        $query = Stocks::query()
            ->join('categories as cat', 'stocks.buy_curr', '=', 'cat.id')
            ->where('stocks.status', 1)
            ->where('cat.category', 'CURRENCY');

        $query->when($agent && $agent !== 'all', function ($q) use ($agent) {
            $q->where('stocks.agent_id', (int) $agent);
        });

        $query->when($buyCurr && $buyCurr !== 'all', function ($q) use ($buyCurr) {
            $q->where('stocks.buy_curr', (int) $buyCurr);
        });

        $total = $query
        ->selectRaw('
            SUM(
                stocks.balance /
                COALESCE(CAST(cat.description AS DECIMAL(20,10)),0)
            ) as total
        ')
        ->value('total');
                    
        return response()->json([
            'base_currency' => $baseCurrencyCode,
            'total_stock' => (float) ($total ?? 0),
        ], 200);                    
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {   
        $itemsPerPage = $request->query('itemsPerPage', 50);
        $currentPage  = $request->query('currentPage', 1);

        $search = trim((string) $request->query('search', ''));
        $status = $request->query('status');
        $agent  = $request->query('agent');
        // $buyCurr = $request->query('buy_currency_id');
        $buyCurr = $request->query('currency');

        $query = Stocks::query()
            ->leftJoin('categories as curr', 'curr.id', '=', 'stocks.buy_curr')
            ->leftJoin('categories as sell_curr', 'sell_curr.id', '=', 'stocks.sell_curr')
            // ->leftJoin('agents as a', 'a.id', '=', 'stocks.agent_id')
            ->select(
                'stocks.*',
                'curr.code as buy_currency_code',
                'sell_curr.code as sell_currency_code'
            );

        // ===== FILTERS =====
        if ($status !== null && $status !== 'all') {
            $query->where('stocks.status', (int) $status);
        }
        if ($agent) {
            $query->where('agent_id', (int) $agent);
        }
        if ($buyCurr) {
            $query->where('stocks.buy_curr', (int) $buyCurr);
        } 

        $query->where(function ($q) {
            $q->whereNull('curr.id')->orWhere('curr.category', 'CURRENCY');
        });
                
        // ===== SEARCH =====
        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('stocks.stock_code', 'LIKE', "%{$search}%")

                    // agent search
                    // ->orWhere('a.code', 'LIKE', "%{$search}%")
                    // ->orWhere('a.name', 'LIKE', "%{$search}%")

                    // buy currency search (by code/name)
                    ->orWhere('curr.code', 'LIKE', "%{$search}%")
                    ->orWhere('curr.name', 'LIKE', "%{$search}%")
                    ;
            });
        }

        // ===== ORDER =====
        $query
            ->orderBy('stocks.status')
            ->orderByDesc('stocks.id');

        // ===== PAGINATION =====
        $stocks = $query->paginate($itemsPerPage, ['*'], 'page', $currentPage);
                
        return response()->json([
            'stock' => $stocks
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'agent_id' => 'required|integer',
            'sell_currency_id' => 'required|integer',
            'sell_amount' => 'required|numeric|min:0',
            'sell_rate' => 'required|numeric|min:0',
            'buy_currency_id' => 'required|integer',
            'buy_amount' => 'required|numeric|min:0',
            'buy_rate' => 'required|numeric|min:0',
            'date' => 'required|date',
            'status' => 'required|numeric',
        ]);

        $stockCode = $this->generateStockCode(
            $request->buy_currency_id,
            $request->agent_id,
            $request->date,
            $request->buy_rate
        );

        $display_rate = (float) $request->buy_rate;
        if ($display_rate < 1){
            $display_rate = 1 / $display_rate;
            $display_rate = (int) round($display_rate * 10000);
        }
        
        $stock = Stocks::create([
            'purchased_date' -> $date,
            'stock_code' => $stockCode,
            'agent_id' => $request->agent_id,
            'sell_curr' => $request->sell_currency_id,
            'sell_amount' => $request->sell_amount,
            'sell_rate' => $request->sell_rate,
            'buy_curr' => $request->buy_currency_id,
            'buy_amount' => $request->buy_amount,
            'buy_rate' => $request->buy_rate,
            'display_rate' => $display_rate,
            'balance' => $request->buy_amount,
            'status' => $request->status,
            'created_by' => auth()->id(),
        ]);

        return response()->json($stock, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Stocks $stock)
    {
     return response()->json(
        $stock->load(['agent', 'currency'])
    );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Stocks $stock)
    {
        return DB::transaction(function () use ($request, $stock) {

            // LOCK the row
            $stock = Stocks::where('id', $stock->id)
                ->lockForUpdate()
                ->first();

            // Closed stock cannot change
            if ($stock->status == 2) {
                return response()->json([
                    'message' => 'CLOSED stock cannot be edited anymore.'
                ], 400);
            }

            // Prevent update if utilized
            if ((float)$stock->buy_amount !== (float)$stock->balance) {
                return response()->json([
                    'message' => 'Stock already utilized/used up.'
                ], 400);
            }

            $request->validate([
                'status' => 'required|integer|in:0,1,2',
            ]);

            $stock->update([
                'status' => $request->status,
                'updated_by' => auth()->id(),
            ]);

            return response()->json([
                'message' => 'Stock status updated successfully.',
                'data' => $stock
            ], 200);
        });      
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Stocks $stock)
    {
        if ((float)$stock->buy_amount !== (float)$stock->balance) {
            return response()->json([
                'message' => 'Used stock cannot be deleted.'
            ], 400);
        }

        $stock->delete();

        return response()->json([
            'message' => 'Stock deleted successfully.'
        ], 200);
    }

    private function generateStockCode($currencyId, $agentId, $date, $rate){
        //get currency buy code
        $currency = Category::find($currencyId);
        $currencyCode = $currency?->code ?? $currencyId;

        //get agent code
        //$agent = \App\Models\Agent::find($agentId); 
        //$agentCode = strtoupper(str_replace(' ', '', $agent?->name ?? $agentId));
        $agentCode = $agentId;

        $dateFormatted = date('Ymd', strtotime($date));
        
        // Count same day + currency + agent
        $count = Stocks::whereDate('created_at', $date)
            ->where('buy_curr', $currencyId)
            ->where('agent_id', $agentId)
            ->count();
        
        $sequence = str_pad($count + 1, 2, '0', STR_PAD_LEFT);
        // if ($rate < 1){
        //     $rate = 1 / $rate;
        // }

        // $rateFormatted = (int) round($rate * 10000);
        $rateFormatted = $rate;

        return "{$currencyCode}-{$agentCode}-{$dateFormatted}-{$sequence}@{$rateFormatted}";
    }

}
