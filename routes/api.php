<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;

Route::post('login', [AuthController::class, 'login'])->middleware('web');
Route::post('logout', [AuthController::class, 'logout'])->middleware('web');


Route::middleware('auth:api')->group(function () {
	Route::post('user', [AuthController::class, 'user']);
	Route::apiResource('roles', RoleController::class);
	Route::apiResource('permissions', PermissionController::class);
	Route::post('roles/{role}/permissions', [RoleController::class, 'assignPermissions']);
});
