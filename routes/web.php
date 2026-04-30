<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\CompanyMasterController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\XEApiController;
use App\Http\Controllers\PdfController;

Route::get('/login', function () {
    return Inertia::render('Login');
})->name('login');

//XE API syncCurrencies run 1x enough to populate currencies table
Route::get('/xe/get-currencies', [XEApiController::class, 'syncCurrencies']);
Route::get('/xe/get-rates', [XEApiController::class, 'syncAllRates']);


Route::get('/', function () {
    return redirect('/dashboard');
})->middleware(['auth', 'permission:dashboard.view']);

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard')->middleware('permission:dashboard.view');


    Route::get('remit', function (Request $request) {
        return Inertia::render('Remit', [
            'initialView' => $request->query('view', null),
        ]);
    })->name('remit')->middleware('permission:remit.view');

    {/* KYC */}
    Route::get('customerlist', function () {
        return Inertia::render('CustomerList');
    })->name('customerlist')->middleware('permission:customer.view');

    Route::get('setcustomertransactionlimit', function () {
        return Inertia::render('CustomerTransactionLimit');
    })->name('setcustomertransactionlimit')->middleware('permission:customer_transaction_limit.view');

    Route::get('highriskcustomer', function () {
        return Inertia::render('HighRiskCustomer');
    })->name('highriskcustomer')->middleware('permission:high_risk_customer.view');

    Route::get('rebatereport', function () {
        return Inertia::render('RebateReport');
    })->name('rebatereport')->middleware('permission:rebate.view');

    Route::get('customerbalancereport', function () {
        return Inertia::render('CustomerBalanceReport');
    })->name('customerbalancereport')->middleware('permission:customer_balance.view');
    
    {/* Currency Service */}
    Route::get('buyselltransactionreport', function () {
        return Inertia::render('BuySellTransactionReport');
    })->name('buyselltransactionreport')->middleware('permission:buy_sell_transaction.view');

    Route::get('dailycurrencyrate', function () {
        return Inertia::render('DailyCurrencyRate');
    })->name('dailycurrencyrate')->middleware('permission:daily_currency_rate.view');

    Route::get('locationcurrencystock', function () {
        return Inertia::render('LocationCurrencyStock');
    })->name('locationcurrencystock')->middleware('permission:location_currency_stock.view');

    Route::get('currencystock', function () {
        return Inertia::render('CurrencyStock');
    })->name('currencystock')->middleware('permission:currency_stock.view');

    Route::get('agentdailyrates', function () {
        return Inertia::render('AgentDailyRates');
    })->name('agentdailyrates')->middleware('permission:agent_daily_rate.view');


    {/* Compliance */}
    Route::get('suspicioustransactionreport', function () {
        return Inertia::render('SuspiciousTransactionReport');
    })->name('suspicioustransactionreport')->middleware('permission:str.view');

    Route::get('screeningpage', function () {
        return Inertia::render('Screening');
    })->name('screeningpage')->middleware('permission:screening_management.view');

    Route::get('maspage', function () {
        return Inertia::render('Mas');
    })->name('maspage')->middleware('permission:mas.view');

    Route::get('alertlist', function () {
        return Inertia::render('AlertList');
    })->name('alertlist')->middleware('permission:alert_list.view');


    {/* TT Report */}
    Route::get('ttauditreport', function () {
        return Inertia::render('TTAuditReport');
    })->name('ttauditreport')->middleware('permission:audit_history_log.view');

    Route::get('ttagentprocessing', function () {
        return Inertia::render('TTAgentProcessingReport');
    })->name('ttagentprocessing')->middleware('permission:agent_processing_report.view');

    Route::get('ttdailysummaryreport', function () {
        return Inertia::render('TTDailySummaryReport');
    })->name('ttdailysummaryreport')->middleware('permission:daily_operation_report.view');


    {/* Profit */}
    Route::get('transactionprofitreport', function () {
        return Inertia::render('TransactionProfitReport');
    })->name('transactionprofitreport')->middleware('permission:transaction_profit_report.view');

    Route::get('remitbireport', function () {
        return Inertia::render('RemitBIReport');
    })->name('remitbireport')->middleware('permission:bi_report.view');

    Route::get('gainlossprofitreport', function () {
        return Inertia::render('GainLossProfitReport');
    })->name('gainlossprofitreport')->middleware('permission:gain_lost_profit_report.view');



    {/* Setting */}
    // Route::get('companymaster', function () {
    //     return Inertia::render('CompanyMaster');
    // })->name('companymaster');
    
    // Route::get('commissionmaster', function () {
    //     return Inertia::render('CommissionMaster');
    // })->name('commissionmaster');

    Route::get('companymaster', [CompanyMasterController::class, 'index'])
    ->name('companymaster')->middleware('permission:company_setting.view');

    Route::get('servicecharge', function () {
        return Inertia::render('ServiceCharge');
    })->name('servicecharge')->middleware('permission:service_charge.view');
    
    Route::get('userrolesmanagement', function () {
        return Inertia::render('UserRoleManagement');
    })->name('userrolesmanagement')->middleware('permission:user_roles_management.view');

    Route::get('systemmasterdata', function () {
        return Inertia::render('SystemMasterData');
    })->name('systemmasterdata')->middleware('permission:system_master_data.view');


	//PDF Printing all will be in PdfController
    Route::middleware(['auth'])->group(function () {
    Route::get('/pdf/remit-receipt/{id}', [PdfController::class, 'remitReceipt']);
    });

});