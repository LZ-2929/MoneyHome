<?php

use App\Http\Controllers\AuthController;

Route::post('login', [AuthController::class, 'login'])->middleware('web');
Route::post('logout', [AuthController::class, 'logout'])->middleware('web');


Route::middleware('auth:api')->group(function () {
	Route::post('user', [AuthController::class, 'user']);
});
