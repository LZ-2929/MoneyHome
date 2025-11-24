<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');


    Route::get('remit', function () {
        return Inertia::render('Remit');
    })->name('remit');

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

    Route::get('locationcurrencystock', function () {
        return Inertia::render('LocationCurrencyStock');
    })->name('locationcurrencystock');

    Route::get('dailycurrencyrate', function () {
        return Inertia::render('DailyCurrencyRate');
    })->name('dailycurrencyrate');

    Route::get('companymaster', function () {
        return Inertia::render('CompanyMaster');
    })->name('companymaster');

    Route::get('screeningmaster', function () {
        return Inertia::render('ScreeningMaster');
    })->name('screeningmaster');

    Route::get('agentdailyrates', function () {
        return Inertia::render('AgentDailyRates');
    })->name('agentdailyrates');

    Route::get('suspicioustransactionreport', function () {
        return Inertia::render('SuspiciousTransactionReport');
    })->name('suspicioustransactionreport');

    Route::get('highriskcustomer', function () {
        return Inertia::render('HighRiskCustomer');
    })->name('highriskcustomer');

    Route::get('setcustomertransactionlimit', function () {
        return Inertia::render('SetCustomerTransactionLimit');
    })->name('setcustomertransactionlimit');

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

    Route::get('customerbalancereport', function () {
        return Inertia::render('CustomerBalanceReport');
    })->name('customerbalancereport');

    Route::get('profitsummaryreport', function () {
        return Inertia::render('ProfitSummaryReport');
    })->name('profitsummaryreport');

    Route::get('profittransactiondetails', function () {
        return Inertia::render('ProfitTransactionDetails');
    })->name('profittransactiondetails');
});

require __DIR__.'/settings.php';
