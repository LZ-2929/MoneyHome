<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('Login');
})->name('login');

// Route::middleware(['auth', 'verified'])->group(function () {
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
    Route::get('companymaster', function () {
        return Inertia::render('CompanyMaster');
    })->name('companymaster');
    
    Route::get('commissionmaster', function () {
        return Inertia::render('CommissionMaster');
    })->name('commissionmaster');

    Route::get('userolemanagement', function () {
        return Inertia::render('UserRoleManagement');
    })->name('userolemanagement');

    Route::get('systemmasterdata', function () {
        return Inertia::render('SystemMasterData');
    })->name('systemmasterdata');








    
    Route::get('remittance', function () {
        return Inertia::render('Remittance');
    })->name('remittance');

    Route::get('buysell', function () {
        return Inertia::render('BuySell');
    })->name('buysell');

    Route::get('cashcustomer', function () {
        return Inertia::render('CashCustomer');
    })->name('cashcustomer');

    Route::get('corporatecustomer', function () {
        return Inertia::render('CorporateCustomer');
    })->name('corporatecustomer');

    Route::get('currency', function () {
        return Inertia::render('Currency');
    })->name('currency');

    Route::get('currencymaster', function () {
        return Inertia::render('CurrencyMaster');
    })->name('currencymaster');

    

    

    

    Route::get('screeningmaster', function () {
        return Inertia::render('ScreeningMaster');
    })->name('screeningmaster');






    Route::get('transactionscreeningreport', function () {
        return Inertia::render('TransactionScreeningReport');
    })->name('transactionscreeningreport');

    Route::get('transactionlisting', function () {
        return Inertia::render('TransactionListing');
    })->name('transactionlisting');

    Route::get('ttagentreportexportsummary', function () {
        return Inertia::render('TTAgentReportExportSummary');
    })->name('ttagentreportexportsummary');

    Route::get('customerlistcash', function () {
        return Inertia::render('CustomerListCash');
    })->name('customerlistcash');

    Route::get('customerlistcorporate', function () {
        return Inertia::render('CustomerListCorporate');
    })->name('customerlistcorporate');

    

    Route::get('profitsummaryreport', function () {
        return Inertia::render('ProfitSummaryReport');
    })->name('profitsummaryreport');

    Route::get('profittransactiondetails', function () {
        return Inertia::render('ProfitTransactionDetails');
    })->name('profittransactiondetails');
// });

