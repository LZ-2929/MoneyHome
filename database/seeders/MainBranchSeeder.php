<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Location;

class MainBranchSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $main_branch = [
            "location_code" => "SG-MAIN",
            "name" => "SG Main Branch",
            "address" => "810 Geylang Road #01-108, City Plaza",
            "phone" => "",
            "postal_code" => "409286",
            "active" => 1
        ];

        Location::updateOrCreate(
            ['location_code' => 'SG-MAIN'], // unique condition
            $main_branch
        );
                
    }
}
