<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TestController extends Controller
{
    public function Test(Request $request) {
        return response()->json(['message' => 'Test'], 200);
    }
}
