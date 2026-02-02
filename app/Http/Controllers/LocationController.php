<?php

namespace App\Http\Controllers;

use App\Http\Resources\LocationOptionResource;
use App\Models\Location;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function optionListing(Request $request)
    {
        $r = Location::where('active', true);
        return LocationOptionResource::collection($r->get());
    }

    public function getBranches()
    {
        $branches = Location::whereNull('deleted_at')->get();
        return response()->json($branches);  // Return branches as JSON
    }    
}
