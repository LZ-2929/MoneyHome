<?php

namespace App\Http\Controllers;

use App\Models\CompanyProfile;
use App\Models\SystemSetting;
use App\Models\Location;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CompanyMasterController extends Controller
{
    public function index()
    {
        //Load Company Profile Table
        $company = CompanyProfile::query()->find(1); 
        
        //Load System Setting Table
        $system_setting = SystemSetting::query()
            ->where('category', 'SYSTEM_CONFIG')
            ->pluck('value', 'sub_category')
            ->toArray();  

        // Default if System Setting empty
        $defaults = [
            'TAX_PERCENT' => '0',
            'MASS_TRANS_LIMIT' => '0',
            'MAX_PASSWORD_ATTEMPT' => '3',
            'PASSWORD_VALIDITY' => '30',
            'COMMISSION_NORMAL' => '0',
            'COMMISSION_EXPRESS' => '0',
            'COMMISSION_WALLET' => '0',
            'RATE_MARGIN' => '0',
        ];

        $system_setting = array_merge($defaults, $system_setting);


        //Load location Table
        $locations = Location::query()
        ->orderBy('location_code')
        ->get();


        return Inertia::render('CompanyMaster', [
            'company' => $company,
            'settings' => $system_setting,
            'locations' => $locations,
            // 'locations' => fn () => Location::orderBy('location_code')->get(),
        ]);

    }


    public function update(Request $request)
    {
        // Validate incoming data
        $validated = $request->validate([
            'companyName' => 'required|string',
            'companyAddress' => 'required|string',
            'companyAddress2' => 'nullable|string',
            'postalCode' => 'required|string',
            'country' => 'required|string',
            'email' => 'required|email',
            'url' => 'required|url',
            'businessRegNumber' => 'required|string',
            'licenseNo' => 'required|string',

            'taxPercentage' => 'required|numeric',
            'massLimit' => 'required|numeric',
            'maxPasswordAttempt' => 'required|numeric',
            'passwordValidity' => 'required|numeric',
            'commissionNormal' => 'required|numeric',
            'commissionExpress' => 'required|numeric',
            'commissionWallet' => 'required|numeric',
            'rateMargin' => 'required|numeric',
        ]);

        // Update company profile
        $company = CompanyProfile::find(1);  // Always update row 1. since this table will only hold this informartion
        $company->update([
            'company_name' => $validated['companyName'],
            'address' => $validated['companyAddress'],
            'address2' => $validated['companyAddress2'],
            'postal_code' => $validated['postalCode'],
            'country' => $validated['country'],
            'email' => $validated['email'],
            'url' => $validated['url'],
            'business_reg_no' => $validated['businessRegNumber'],
            'license_no' => $validated['licenseNo'],
        ]);

        // Update system settings in other table
        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'TAX_PERCENT'],
            ['value' => $validated['taxPercentage']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'MASS_TRANS_LIMIT'],
            ['value' => $validated['massLimit']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'MAX_PASSWORD_ATTEMPT'],
            ['value' => $validated['maxPasswordAttempt']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'PASSWORD_VALIDITY'],
            ['value' => $validated['passwordValidity']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'COMMISSION_NORMAL'],
            ['value' => $validated['commissionNormal']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'COMMISSION_EXPRESS'],
            ['value' => $validated['commissionExpress']]
        );

        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'COMMISSION_WALLET'],
            ['value' => $validated['commissionWallet']]
        );
        
        SystemSetting::updateOrCreate(
            ['category' => 'SYSTEM_CONFIG', 'sub_category' => 'RATE_MARGIN'],
            ['value' => $validated['rateMargin']]
        );
        
        return response()->json(['status' => 'success']);
    }


    public function createBranch(Request $request)
    {
      $data = $request->validate([
        'code' => 'required|string|max:20|unique:locations,location_code',
        'name' => 'required|string|max:255',
        'address' => 'nullable|string|max:255',
        'postalCode' => 'nullable|string|max:10',
        'phoneNumber' => 'nullable|string|max:20',
        'faxNumber' => 'nullable|string|max:20',
        'active' => 'required|boolean',
      ]);

      // Map frontend keys -> DB columns
      $branch = Location::create([
        'location_code' => strtoupper($data['code']),
        'name' => $data['name'],
        'address' => $data['address'] ?? null,
        'postal_code' => $data['postalCode'] ?? null,
        'phone' => $data['phoneNumber'] ?? null,
        'fax' => $data['faxNumber'] ?? null,
        'active' => $data['active'], // make sure column exists
        'updated_by' => auth()->id(),
      ]);

      return response()->json([
        'message' => 'New Branch added!',
        'data' => $branch,
        'auth_check' => auth()->check(),
        'auth_id' => auth()->id(),
      ], 201);
    }

}
