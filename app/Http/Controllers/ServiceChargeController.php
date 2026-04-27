<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\ServiceCharges;
use Illuminate\Support\Facades\DB;

class ServiceChargeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $rows = DB::table('categories as B')
        ->leftJoin('service_charges as A', function ($join) {
            $join->on('A.currency_id', '=', 'B.id');
        })
        ->leftJoin('users as C', 'A.updated_by', '=', 'C.id')
        ->where('B.active', 1)
        ->where('B.category', 'CURRENCY')
        ->select(
            'B.id as currency_id',
            'B.code',
            'B.name',
            DB::raw('COALESCE(A.normal, 0) as normal'),
            DB::raw('COALESCE(A.express, 0) as express'),
            DB::raw('COALESCE(A.wallet, 0) as wallet'),
            'C.username',
            'A.updated_at'
        )
        ->orderBy('B.code')
        ->get();

        return response()->json($rows);        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'normal'  => 'required|numeric|min:0',
            'express' => 'required|numeric|min:0',
            'wallet'  => 'required|numeric|min:0',
        ]);    
            
        $serviceCharge = ServiceCharges::firstOrNew([
            'currency_id' => $id,
        ]);

        // If NEW record → set created_by
        if (!$serviceCharge->exists) {
            $serviceCharge->created_by = auth()->id();
        }

        // Always update values
        $serviceCharge->normal = $validated['normal'];
        $serviceCharge->express = $validated['express'];
        $serviceCharge->wallet = $validated['wallet'];

        // Always set updated_by
        $serviceCharge->updated_by = auth()->id();
        
        $serviceCharge->save();

        return response()->json([
            'message' => $serviceCharge->wasRecentlyCreated
                ? 'Service charge created'
                : 'Service charge updated',
            'data' => $serviceCharge
        ]);
                
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
