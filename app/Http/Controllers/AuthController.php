<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Passport\Token;

use Illuminate\Support\Facades\DB;

class AuthController extends Controller
{
    public function login(Request $request) {
        $request->validate([
            'username' => 'required',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('username', 'password'))) {
            return back()->withErrors(['username' => 'Invalid login']);
        }

        $user = $request->user();

        // Check if user has a location_id
        if (!$user->location_id || $user->location_id === 0) {
            return back()->withErrors(['location' => 'User has no branch assigned.']);
        }

        $baseCurrency = DB::table('system_setting')
            ->where('category', 'BASE_CURRENCY')
            ->value('value');
        // $request->session()->put('baseCurrency', $baseCurrency);

        Token::where('user_id', $user->id)->update(['revoked' => true]);
        
        $tokenResult = $user->createToken('Personal Access Token');
        $token = $tokenResult->token;
        
        $token->save();

        $user->last_login_at = Carbon::now();
        $user->save();
        
        return response()->json([
            'bearer_token' => $tokenResult->accessToken,
            'token_type' => 'Bearer',
            'base_currency' => $baseCurrency ?? 'SGD',
            'branch_id' => $user->location_id,
            'expires_at' => Carbon::parse(
                $tokenResult->token->expires_at
            )->toDateTimeString()
            ], 200);
    }

    public function logout(Request $request) {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    public function user(Request $request)
    {
        $user = $request->user();
        if ($user) {
            return new UserResource($user);
        }
        return response()->json(null, 204);
    }
}
