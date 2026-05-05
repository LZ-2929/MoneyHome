<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::firstOrCreate(
            ['email' => 'admin@haratan.com'],
            [
                'name' => 'admin',
                'username' => 'admin',
                'password' => 'admin',
                'email_verified_at' => now(),
            ]
        );

         $this->call([
            CompanyProfileSeeder::class,
            PermissionSeeder::class,
            RoleSeeder::class,
            CurrencyListingSeeder::class,
            CountryListingSeeder::class,
            NationalityListingSeeder::class,
            EmploymentTypeListingSeeder::class,
            SourceOfIncomeListingSeeder::class,
            NatureOfBusinessiListingSeeder::class,
            SettlementModeListingSeeder::class,
            RelationshipListingSeeder::class,
            PurposeListingSeeder::class,
            BankListingSeeder::class,
            SWIFTListingSeeder::class,
            IdentifierListingSeeder::class,
            EmploymentClassListingSeeder::class,
            SystemSettingSeeder::class,
        ]);
    }
}
