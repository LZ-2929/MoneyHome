<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AlertController;
use App\Http\Controllers\CompanyMasterController;
use App\Http\Controllers\BranchController;
use App\Http\Controllers\CashCustomerController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CorporateCustomerController;
use App\Http\Controllers\CorporateCustomerListingController;
use App\Http\Controllers\CurrencyRatesController;
use App\Http\Controllers\CustomerListingController;
use App\Http\Controllers\StockController;
use App\Http\Controllers\CustomerLookupController;
use App\Http\Controllers\RemitController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\ServiceChargeController;
use App\Http\Controllers\ScreeningController;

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
	Route::apiResource('alerts', AlertController::class);

	Route::post('/saveCompanySetting', [CompanyMasterController::class, 'update']);

	Route::apiResource('company/branches', BranchController::class);

	Route::get('/categories/options', [CategoryController::class, 'options']);
	Route::apiResource('categories',  CategoryController::class);

	// Route::get('branches-listing', [LocationController::class, 'getBranches']);
	Route::get('branches-listing', [BranchController::class, 'getBranches']);
	Route::get('currency-listing', [CategoryController::class, 'currencyOptionListing']);
	Route::get('currency-listing-all', [CategoryController::class, 'currencyOptionListingAll']);
	Route::get('currency-listing-detailed', [CategoryController::class, 'currencyOptionListingDetailed']);

	Route::get('currencyRates/get-rate-margin', [CurrencyRatesController::class, 'getRateMargin']);
	Route::get('currencyRates/get-sync-time', [CurrencyRatesController::class, 'getSyncTime']);
	Route::get('currencyRates/history', [CurrencyRatesController::class, 'getHistory']);
	Route::post('currencyRates/sync-rates', [CurrencyRatesController::class, 'syncCurrencyRates']);
	Route::apiResource('currencyRates', CurrencyRatesController::class);

	
	Route::get('cashCustomer/export', [CashCustomerController::class, 'exportExcel']);
	Route::apiResource('cashCustomer', CashCustomerController::class);

	Route::apiResource('corporateCustomer', CorporateCustomerController::class);

	// Cash customer documents
	Route::get('/cash-customers/{id}/documents', [CashCustomerController::class, 'getDocuments']);
	Route::delete('/cash-customers/{id}/documents/{type}', [CashCustomerController::class, 'deleteDocument']);

	// Corporate customer documents
	Route::get('/corporate-customers/{id}/documents', [CorporateCustomerController::class, 'getDocuments']);
	Route::delete('/corporate-customers/{id}/documents/{type}', [CorporateCustomerController::class, 'deleteDocument']);

	// Route::apiResource('cash-customer-beneficiaries', CashCustomerBeneficiaryController::class);
	// Route::apiResource('corporate-customer-beneficiaries', CorporateCustomerBeneficiaryController::class);
	Route::post('/cash-customers/{cashCustomer}/beneficiaries', [CashCustomerController::class, 'saveBeneficiary']);
	Route::delete('/cash-customers/{cashCustomer}/beneficiaries/{beneId}', [CashCustomerController::class, 'deleteBeneficiary']);
	Route::post('/corporate-customers/{corporateCustomer}/beneficiaries', [CorporateCustomerController::class, 'saveBeneficiary']);
	Route::delete('/corporate-customers/{corporateCustomer}/beneficiaries/{beneId}', [CorporateCustomerController::class, 'deleteBeneficiary']);
	Route::get('/stocks/export', [StockController::class, 'exportExcel']);
	Route::get('/stocks/summary-open', [StockController::class, 'summaryOpenStock']);
	Route::apiResource('stocks', StockController::class);

	Route::get('/agents', [AgentController::class, 'index']);	
	Route::get('getCurrencyRates', [CurrencyRatesController::class, 'getCurrencyRate']);

  Route::get('/customer/search', [CustomerLookupController::class, 'search']);
  Route::get('/customer/multisearch', [CustomerLookupController::class, 'multiSearch']);
  Route::get('/customer/{id}/beneficiaries', [CustomerLookupController::class, 'beneficiaries']);

	Route::get('/swift/search', [CategoryController::class, 'swiftSearch']);
	
	Route::post('remits/get-commission-rate', [RemitController::class, 'getCommissionRate']);
	Route::get('/remits/{id}/payments', [RemitController::class, 'getPayments']);
	Route::post('/remits/{id}/payments', [RemitController::class, 'savePayments']);
	Route::apiResource('remits', RemitController::class);
	Route::apiResource('service-charges',  ServiceChargeController::class);
	Route::get('/screenings/by-remit-id', [ScreeningController::class, 'getByRemit']);
	Route::post('/screenings/{id}/approve', [ScreeningController::class, 'approve']);
	Route::post('/screenings/{id}/reject', [ScreeningController::class, 'reject']);
	Route::post('/screenings/screen-now', [ScreeningController::class, 'screenNow']);	
	Route::apiResource('screenings', ScreeningController::class);


	});
