<!DOCTYPE html>
<html>
<head>
  <title>Receipt - {{ $remit->payment_code ?? '-' }}</title>
  <meta charset="utf-8">
  <style>
    /* @page { size: A4; margin: 8mm; } */
    @page { size: A4; margin: 0; }

    body {
      display: block;
      margin: 8px;
    }

    body > div {
        /* box-shadow: 0 0 5px rgba(0, 0, 0, 0.3) !important; */
        margin: 10px auto !important;
        font-family: "LTVWKL+DejaVu Sans Condensed";
    }

    * {
      box-sizing: border-box;
    }

    .page{
      font-size: 1em;
      line-height: 0.0em;
      width: 49.58333em;
      height: 70.08334em;
      border-style: none;
      display: block;
      margin: 0em;      
    }

    .logo{
      height: 50px;
    }

    .company-name{
      word-spacing: 0.0001em;
      letter-spacing: -0.0001em;
      line-height: 1.164063em;
      font-size: 0.833333em;
      font-family: "QKICPJ+DejaVu Sans Condensed Bold";
      white-space: nowrap;
    }
    .company-detail{
      word-spacing: 0.0004em;
      letter-spacing: -0.0001em;
      font-size: 0.833333em;
      font-family: "LTVWKL+DejaVu Sans Condensed";
      line-height: 1.164063em;
      white-space: nowrap;
    }
    .header{
      width: 100%;
      display: flex;
      padding: 10px 10px 2px 10px;
    }
    .header-left{
      width: 65%;
      display: flex;
    }
    .header-right{
      width: 35%;
    }
    .oc-text{
      font-family: "QKICPJ+DejaVu Sans Condensed Bold";
      font-size: 0.8em;
      line-height: 1.164063em;
      word-spacing: 0.0002em;
      padding-right: 20px;
      font-style: italic;
    }
    .header-text{
      word-spacing: 0.0001em;
      letter-spacing: 0.0001em;
      font-size: 0.833333em;
      line-height: 1.164063em;
      white-space: nowrap;
    }
    .receipt-no{
      font-size: 0.875em;
      font-family: "QKICPJ+DejaVu Sans Condensed Bold";
      letter-spacing: 0em;
      line-height: 1.164063em;
      white-space: nowrap;
    }

    .text-right { text-align: right }
    .text-center { text-align: center }

    @media screen and (min-device-pixel-ratio:0), (-webkit-min-device-pixel-ratio:0), (min--moz-device-pixel-ratio: 0) {.pdf24_view{ font-size:10em; transform:scale(0.1); -moz-transform:scale(0.1); -webkit-transform:scale(0.1); -moz-transform-origin:top left; -webkit-transform-origin:top left; } }

    @media print{.pdf24_view {font-size:1em; transform:scale(1);}}

    @font-face {
      font-family:"QKICPJ+DejaVu Sans Condensed Bold";
      src:url("data:application/octet-stream;base64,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") format("woff");
    }

    @font-face {
      font-family:"LTVWKL+DejaVu Sans Condensed";
      src:url("data:application/octet-stream;base64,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") format("woff");
    }

    .remit-detail{
      word-spacing: 0.0005em;
      font-size: 0.72em;
      letter-spacing: 0.0001em;
      line-height: 1.164063em;
      white-space: normal;
      border-top: 2px solid #aba8a8;
      padding-top: 5px;
      display: flex;
      gap: 8px;
    }

    .content{
      padding:5px 15px;
    }

    .remit-header{
      word-spacing: 0.0001em;
      /*font-size: 0.760167em;*/
      font-size: 1em;
      font-family: "QKICPJ+DejaVu Sans Condensed Bold";
      letter-spacing: 0em;
      line-height: 1.164063em;
      white-space: nowrap;
    }

    .col-name{
      width: 140px;
    }
    .td-colon{
      width: 10px;
    }

    .remit-left,
    .remit-right {
      flex: 1;
      min-width: 0;
    }

    .remit-content{
      word-spacing: 0.0005em;
      font-size: 0.760167em;
      letter-spacing: 0.0001em;
      line-height: 1.164063em;
      white-space: nowrap;
    }

    .remit-bold{
      font-family: "QKICPJ+DejaVu Sans Condensed Bold";
      font-weight: 600;
    }
    .remit-big{
      font-size: 1.1em;
    }
    .remit-small{
      font-size: 0.7em;
    }
    table{
      width: 100%;
    }
    .total-row td {
      padding-top: 12px;
    }
    .note-section {
      justify-content: center;
      text-align: center;
    }
    .signature-section{
      height: 80px;
    }
    .red-divider{
      border-bottom: 1px dashed red;
      margin: 10px 0;
    }

  </style>

</head>


<body>

  @php
    $displayRate = (int) $remit->useBase === 1
      ? $remit->rate_conversion
      : $remit->rate_exchange;
  @endphp

  @php
  $paymentText = $remit->payment_details
      ->map(fn($p) => strtoupper($p->paid_mode) . ' ' . number_format($p->paid_amount, 2))
      ->implode(', ');
  @endphp

  <div class="page">

    <!-- HEADER ------------------------------------------------------------------------------------------------------------------------------------>
    <div class=header>
      <div class="header-left">
        <div style="width: 100px; padding-top: 30px; text-align: center;"><img class="logo" src="{{ public_path('images/logo-circle.png') }}"></div>
        <div style="margin-top: 25px;">
          <div class="company-name">{{ $company->company_name ?? '' }}</div>
          <div class="company-detail">{{ $company->address ?? '' }} {{ $company->address2 ?? '' }}, {{ $company->country ?? '' }} {{ $company->postal_code ?? '' }}</div>
          <div class="company-detail">Reg no: {{ $company->business_reg_no ?? '' }}; Tel: +65 67486004</div>
          <div class="company-detail">Email: {{ $company->email ?? '' }} - {{ preg_replace('#^https?://#', '', $company->url ?? '') }}</div>
        </div>
      </div>
      <div class="header-right">
        <div class="oc-text" style="text-align:right">OFFICE COPY</div>
        <div>
          <table>
            <tr><td class="header-text">Receipt No:   </td><td class="receipt-no">{{ $remit->payment_code ?? '-' }}</td></tr>
            <tr><td class="header-text">Date:         </td><td class="header-text">{{ \Carbon\Carbon::parse($remit->payment_at)->timezone(config('app.timezone_display'))->format('d-m-Y H:i:s') }}</td></tr>
            <tr><td class="header-text">Service Type: </td><td class="header-text"><b>
                {{ match((int) $remit->service_type) {
                    0 => 'Normal',
                    1 => 'Express',
                    2 => 'Wallet',
                    default => '-',
                } }}
            </b></td></tr>
          </table>
        </div>
      </div>
    </div>
    <!-- END HEADER -------------------------------------------------------------------------------------------------------------------------------->


    <!-- REMITTER / TRANSACTION DETAIL ------------------------------------------------------------------------------------------------------------->
    <div class="content">
      <div class="remit-detail">
        <div class="remit-left">
          <table>
            <tr><td colspan="2" class="remit-header">REMITTER DETAILS</td></tr>
            <tr><td class="col-name">Remitter ID</td>                     <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_code ?? '' }}</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Name</td>    <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->customer_name }}</td></tr>
            <tr><td class="col-name">NRIC/FIN</td>                        <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_nric ?? '' }}</td></tr>
            <tr><td class="col-name">Mobile</td>                          <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_mobile_no ?? '' }}</td></tr>
            <tr><td class="col-name">Nationality</td>                     <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_nationality_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Address</td>            <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_address ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Pay Mode</td>           <td class="td-colon" valign="top">:</td><td valign="top">{{ $paymentText }}</td></tr>

          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td colspan="2" class="remit-header">TRANSACTION  DETAILS</td></tr>
            <tr><td class="col-name">Currency</td>                  <td class="td-colon">:</td><td class="text-right">{{ $remit->sell_currency->code ?? '-' }}</td></tr>
            <tr><td class="col-name remit-bold">F.C. Amount</td>    <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->sell_amount ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Conv. Rate</td>                <td class="td-colon">:</td><td class="text-right">{{ number_format((float) $displayRate, 10) }}</td></tr>
            <tr><td class="col-name remit-bold">L.C. Amount</td>    <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->buy_amount ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Service Charge</td>            <td class="td-colon">:</td><td class="text-right">{{ number_format($remit->service_fee ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Additional Charges</td>        <td class="td-colon">:</td><td class="text-right">0.00</td></tr>
            <tr class="total-row">
                <td class="col-name remit-bold">Total Payable</td>  <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->total_amount ?? 0, 2) }}</td></tr>
          </table>
        </div>
      </div>
    </div>
    <!-- END REMITTER / TRANSACTION DETAIL --------------------------------------------------------------------------------------------------------->


    <!-- BENE / BANK DETAIL ------------------------------------------------------------------------------------------------------------------------>
    <div class="content">
      <div class="remit-detail">
        <div class="remit-left">
          <table>
            <tr><td colspan="2" class="remit-header">BENEFICIARY DETAILS</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Name</td>          <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->beneficiary_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Mobile</td>                   <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_mobile_no ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Address</td>                  <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->address ?? '' }}, {{ $remit->beneficiary_country_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Relation with Remitter</td>   <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_relationship ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Purpose of Remittance</td>    <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->purpose ?? '' }}</td></tr>
          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td colspan="2" class="remit-header">BANK DETAILS</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Account No.</td> <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->beneficiary_bank_account_number ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Bank Name</td>              <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_bank_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Branch Name</td>            <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_bank_branch ?? '' }}</td></tr>
            <tr><td class="col-name">Swift Code</td>                          <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_swiftcode ?? '' }}</td></tr>

          </table>
        </div>
      </div>
    </div>          
    <!-- END BENE / BANK DETAIL -------------------------------------------------------------------------------------------------------------------->


    <!-- NOTE -------------------------------------------------------------------------------------------------------------------------------------->
    <div class="content">
      <div class="remit-detail note-section" style="width:100%">
        <div>
          Note: Kindly verify all details on the receipt before leaving the counter. No claims will be entertained thereafter.<br>
          <span class="xremit-bold">SERVICE CHARGE IS NOT REFUNDABLE.</span><br>
          <span class="remit-small">
          I/We confirm that the information provided is true and complete. The funds transferred are my/our own and not from any illegal activities. This transaction is subject to haratan.com.sg Terms & Conditions.
          </span>
        </div>
    
      </div>
    </div>
    <!-- END NOTE ---------------------------------------------------------------------------------------------------------------------------------->


    <!-- SIGNATURE --------------------------------------------------------------------------------------------------------------------------------->
    <div class="content signature-section red-divider" style="margin-bottom: 0px;">
      <div class="remit-detail " style="height: 80px;">
        <div class="remit-left">
          <table>
            <tr><td class="remit-bold">Customer Signature
          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td class="col-name remit-bold">Issued By</td><td class="td-colon">:</td><td class="remit-bold">{{ strtoupper($remit->staff->name ?? '') }}</td></tr>
          </table>          
        </div>
      </div>
    </div>
    <!-- END SIGNATURE ----------------------------------------------------------------------------------------------------------------------------->



<!-- CUSTOMER COPY --------------------------------------------------------------------------------------------------------------------------------->    


    <!-- HEADER ------------------------------------------------------------------------------------------------------------------------------------>
    <div class=header>
      <div class="header-left">
        <div style="width: 100px; padding-top: 30px; text-align: center;"><img class="logo" src="{{ public_path('images/logo-circle.png') }}"></div>
        <div style="margin-top: 25px;">
          <div class="company-name">{{ $company->company_name ?? '' }}</div>
          <div class="company-detail">{{ $company->address ?? '' }} {{ $company->address2 ?? '' }}, {{ $company->country ?? '' }} {{ $company->postal_code ?? '' }}</div>
          <div class="company-detail">Reg no: {{ $company->business_reg_no ?? '' }}; Tel: +65 67486004</div>
          <div class="company-detail">Email: {{ $company->email ?? '' }} - {{ preg_replace('#^https?://#', '', $company->url ?? '') }}</div>
        </div>
      </div>
      <div class="header-right">
        <div class="oc-text" style="text-align:right">CUSTOMER COPY</div>
        <div>
          <table>
            <tr><td class="header-text">Receipt No:   </td><td class="receipt-no">{{ $remit->payment_code ?? '-' }}</td></tr>
            <tr><td class="header-text">Date:         </td><td class="header-text">{{ \Carbon\Carbon::parse($remit->payment_at)->timezone(config('app.timezone_display'))->format('d-m-Y H:i:s') }}</td></tr>
            <tr><td class="header-text">Service Type: </td><td class="header-text"><b>
              {{ match((int) $remit->service_type) {
                  0 => 'Normal',
                  1 => 'Express',
                  2 => 'Wallet',
                  default => '-',
              } }}              
            </b></td></tr>
          </table>
        </div>
      </div>
    </div>
    <!-- END HEADER --------------------------------------------------------------------------------------------------------------------------------->


    <!-- REMITTER / TRANSACTION DETAIL ------------------------------------------------------------------------------------------------------------->
    <div class="content">
      <div class="remit-detail">
        <div class="remit-left">
          <table>
            <tr><td colspan="2" class="remit-header">REMITTER DETAILS</td></tr>
            <tr><td class="col-name">Remitter ID</td>                     <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_code ?? '' }}</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Name</td>    <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->customer_name }}</td></tr>
            <tr><td class="col-name">NRIC/FIN</td>                        <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_nric ?? '' }}</td></tr>
            <tr><td class="col-name">Mobile</td>                          <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_mobile_no ?? '' }}</td></tr>
            <tr><td class="col-name">Nationality</td>                     <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_nationality_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Address</td>            <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->customer_address ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Pay Mode</td>           <td class="td-colon" valign="top">:</td><td valign="top">{{ $paymentText }}</td></tr>

          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td colspan="2" class="remit-header">TRANSACTION  DETAILS</td></tr>
            <tr><td class="col-name">Currency</td>                  <td class="td-colon">:</td><td class="text-right">{{ $remit->sell_currency->code ?? '-' }}</td></tr>
            <tr><td class="col-name remit-bold">F.C. Amount</td>    <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->sell_amount ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Conv. Rate</td>                <td class="td-colon">:</td><td class="text-right">{{ number_format((float) $displayRate, 10) }}</td></tr>
            <tr><td class="col-name remit-bold">L.C. Amount</td>    <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->buy_amount ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Service Charge</td>            <td class="td-colon">:</td><td class="text-right">{{ number_format($remit->service_fee ?? 0, 2) }}</td></tr>
            <tr><td class="col-name">Additional Charges</td>        <td class="td-colon">:</td><td class="text-right">0.00</td></tr>
            <tr class="total-row">
                <td class="col-name remit-bold">Total Payable</td>  <td class="td-colon">:</td><td class="text-right remit-bold remit-big">{{ number_format($remit->total_amount ?? 0, 2) }}</td></tr>
          </table>
        </div>
      </div>
    </div>
    <!-- END REMITTER / TRANSACTION DETAIL --------------------------------------------------------------------------------------------------------->


    <!-- BENE / BANK DETAIL ------------------------------------------------------------------------------------------------------------------------>
    <div class="content">
      <div class="remit-detail">
        <div class="remit-left">
          <table>
            <tr><td colspan="2" class="remit-header">BENEFICIARY DETAILS</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Name</td>          <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->beneficiary_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Mobile</td>                   <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_mobile_no ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Address</td>                  <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->address ?? '' }}, {{ $remit->beneficiary_country_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Relation with Remitter</td>   <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_relationship ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Purpose of Remittance</td>    <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->purpose ?? '' }}</td></tr>
          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td colspan="2" class="remit-header">BANK DETAILS</td></tr>
            <tr><td class="col-name remit-bold" valign="top">Account No.</td> <td class="td-colon" valign="top">:</td><td valign="top" class="remit-bold">{{ $remit->beneficiary_bank_account_number ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Bank Name</td>              <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_bank_name ?? '' }}</td></tr>
            <tr><td class="col-name" valign="top">Branch Name</td>            <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_bank_branch ?? '' }}</td></tr>
            <tr><td class="col-name">Swift Code</td>                          <td class="td-colon" valign="top">:</td><td valign="top">{{ $remit->beneficiary_swiftcode ?? '' }}</td></tr>

          </table>
        </div>
      </div>
    </div>          
    <!-- END BENE / BANK DETAIL -------------------------------------------------------------------------------------------------------------------->


    <!-- NOTE -------------------------------------------------------------------------------------------------------------------------------------->
    <div class="content">
      <div class="remit-detail note-section" style="width:100%">
        <div>
          Note: Kindly verify all details on the receipt before leaving the counter. No claims will be entertained thereafter.<br>
          <span class="xremit-bold">SERVICE CHARGE IS NOT REFUNDABLE.</span><br>
          <span class="remit-small">
          I/We confirm that the information provided is true and complete. The funds transferred are my/our own and not from any illegal activities. This transaction is subject to haratan.com.sg Terms & Conditions.
          </span>
        </div>
    
      </div>
    </div>
    <!-- END NOTE ---------------------------------------------------------------------------------------------------------------------------------->


    <!-- SIGNATURE --------------------------------------------------------------------------------------------------------------------------------->
    <div class="content signature-section" style="margin-bottom: 0px;">
      <div class="remit-detail " style="height: 80px;">
        <div class="remit-left">
          <table>
            <tr><td class="remit-bold">Customer Signature
          </table>
        </div>
        <div class="remit-right">
          <table>
            <tr><td class="col-name remit-bold">Issued By</td><td class="td-colon">:</td><td class="remit-bold">{{ strtoupper($remit->staff->name ?? '') }}</td></tr>
          </table>          
        </div>
      </div>
    </div>
    <!-- END SIGNATURE ----------------------------------------------------------------------------------------------------------------------------->


<!-- END CUSTOMER COPY ------------------------------------------------------------------------------------------------------------------------------>    

  </div> <!-- end page -->

</body>

</html>