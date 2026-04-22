<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

use App\Models\SystemSetting;

class RemitController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function getCommissionRate(Request $request){
        // Validate input
        $validated = $request->validate([
            'serviceType' => 'required|integer',
            'customerType' => 'required|integer',
            'customerID' => 'required|integer',
        ]);

        // Fetch commission rate based on service type and customer ID
        $commission_type = "";
        if ($validated['serviceType'] === 0){
            $commission_type = "NORMAL";
        }else{
            $commission_type = "EXPRESS";
        }
        $commissionRate = SystemSetting::where('category', 'SYSTEM_CONFIG')
            ->where('sub_category', 'COMMISSION_' . $commission_type)
            ->first();

        if ($commissionRate) {
            return response()->json(['value' => $commissionRate->value]);
        } else {
            return response()->json(['value' => 0], 404);  // Return 0 if not found
        }        
    }
}
