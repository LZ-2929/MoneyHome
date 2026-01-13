<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\CompanyMasterController;

Route::get('/login', function () {
    return Inertia::render('Login');
})->name('login');

Route::get('/', function () {
    return redirect('/dashboard');
})->middleware('auth');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');


    Route::get('remit', function (Request $request) {
        return Inertia::render('Remit', [
            'initialView' => $request->query('view', null),
        ]);
    })->name('remit');

    {/* KYC */}
    Route::get('customerlist', function () {
        return Inertia::render('CustomerList');
    })->name('customerlist');

    Route::get('setcustomertransactionlimit', function () {
        return Inertia::render('CustomerTransactionLimit');
    })->name('setcustomertransactionlimit');

    Route::get('highriskcustomer', function () {
        return Inertia::render('HighRiskCustomer');
    })->name('highriskcustomer');

    Route::get('rebatereport', function () {
        return Inertia::render('RebateReport');
    })->name('rebatereport');

    Route::get('customerbalancereport', function () {
        return Inertia::render('CustomerBalanceReport');
    })->name('customerbalancereport');
    
    {/* Currency Service */}
    Route::get('buyselltransactionreport', function () {
        return Inertia::render('BuySellTransactionReport');
    })->name('buyselltransactionreport');

    Route::get('dailycurrencyrate', function () {
        return Inertia::render('DailyCurrencyRate');
    })->name('dailycurrencyrate');

    Route::get('locationcurrencystock', function () {
        return Inertia::render('LocationCurrencyStock');
    })->name('locationcurrencystock');

    Route::get('agentdailyrates', function () {
        return Inertia::render('AgentDailyRates');
    })->name('agentdailyrates');


    {/* Compliance */}
    Route::get('suspicioustransactionreport', function () {
        return Inertia::render('SuspiciousTransactionReport');
    })->name('suspicioustransactionreport');

    Route::get('screeningpage', function () {
        return Inertia::render('Screening');
    })->name('screeningpage');

    Route::get('maspage', function () {
        return Inertia::render('Mas');
    })->name('maspage');

    Route::get('haratanalertlist', function () {
        return Inertia::render('HaratanAlertList');
    })->name('haratanalertlist');


    {/* TT Report */}
    Route::get('ttauditreport', function () {
        return Inertia::render('TTAuditReport');
    })->name('ttauditreport');

    Route::get('ttagentprocessing', function () {
        return Inertia::render('TTAgentProcessingReport');
    })->name('ttagentprocessing');

    Route::get('ttdailysummaryreport', function () {
        return Inertia::render('TTDailySummaryReport');
    })->name('ttdailysummaryreport');


    {/* Profit */}
    Route::get('transactionprofitreport', function () {
        return Inertia::render('TransactionProfitReport');
    })->name('transactionprofitreport');

    Route::get('remitbireport', function () {
        return Inertia::render('RemitBIReport');
    })->name('remitbireport');

    Route::get('gainlossprofitreport', function () {
        return Inertia::render('GainLossProfitReport');
    })->name('gainlossprofitreport');



    {/* Setting */}
    // Route::get('companymaster', function () {
    //     return Inertia::render('CompanyMaster');
    // })->name('companymaster');
    Route::get('companymaster', [CompanyMasterController::class, 'index'])
    ->name('companymaster');

    Route::get('userrolesmanagement', function () {
        return Inertia::render('UserRoleManagement');
    })->name('userrolesmanagement');

    Route::get('systemmasterdata', function () {
        return Inertia::render('SystemMasterData');
    })->name('systemmasterdata');

});