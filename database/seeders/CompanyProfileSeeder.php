<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\CompanyProfile;

class CompanyProfileSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        CompanyProfile::updateOrCreate(
            ['id' => 1],
            [
                'company_name' => 'Haratan Servicing Pte Ltd',
                'address' => '810 Geylang Rd #01-108',
                'address2' => 'City Plaza',
                'postal_code' => '409286',
                'country' => 'Singapore',
                'email' => 'info@haratan.com.sg',
                'url' => 'https://www.haratan.com.sg',
                'business_reg_no' => '200613187B',
                'license_no' => 'PS20201001A',
                'updated_by' => null,
            ]
        );

    }
}
