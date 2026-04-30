<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Remits;
use App\Models\SystemSetting;
use App\Models\CompanyProfile;
use Spatie\LaravelPdf\Facades\Pdf;
use Spatie\Browsershot\Browsershot;

class PdfController extends Controller
{
    public function remitReceipt($id)
    {   
        //in case rain forgot. payment_details and sell_currency here are functions in Remit Model!!
        $remit = Remits::with(['payment_details','sell_currency','staff'])->findOrFail($id);
        $company = CompanyProfile::findOrFail(1);

        return Pdf::view('pdf.receipt', [
            'remit' => $remit,
            'company' => $company,
            
        ])
        ->withBrowsershot(function (Browsershot $browsershot) {
            $browsershot->setChromePath('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');
        })        
        ->format('A4')
        ->name("receipt-{$remit->id}.pdf")
        ->inline(); //open in browser        
    }

}
