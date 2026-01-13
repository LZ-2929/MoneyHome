<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CompanyMasterController;
use App\Http\Controllers\BranchController;

Route::post('login', [AuthController::class, 'login'])->middleware('web');
Route::post('logout', [AuthController::class, 'logout'])->middleware('web');


Route::middleware('auth:api')->group(function () {
	Route::post('user', [AuthController::class, 'user']);
	Route::post('users/{user}/roles', [UserController::class, 'assignRole']);
	Route::apiResource('users', UserController::class);
	Route::get('roles/option-listing', [RoleController::class, 'optionListing']);
	Route::apiResource('roles', RoleController::class);
	Route::apiResource('permissions', PermissionController::class);
	Route::post('roles/{role}/permissions', [RoleController::class, 'assignPermissions']);
	Route::get('locations/option-listing', [LocationController::class, 'optionListing']);
	Route::post('/saveCompanySetting', [CompanyMasterController::class, 'update']);
	// Route::post('/company/branches', [CompanyMasterController::class, 'createBranch']);
	Route::apiResource('company/branches', BranchController::class);
	// Route::post('/company/branches/{id}', [CompanyMasterController::class, 'updateBranch']);
});
