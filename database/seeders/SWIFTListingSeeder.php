<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

use App\Models\Category;

class SWIFTListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $categories = DB::table('categories')
            ->whereIn('category', ['BANK', 'COUNTRY'])
            ->get();

        $countryLookup = [];
        $bankLookup = [];

        foreach ($categories as $category) {
            if ($category->category == 'COUNTRY') {
                $countryLookup[strtolower($category->name)] = $category->id; 
            } elseif ($category->category == 'BANK') {
                $bankLookup[strtolower($category->name)] = $category->id;
            }
        }


        $filePath = storage_path('app/swift2.txt');
        $fileData = File::get($filePath);

        $data = json_decode($fileData, true);
        foreach ($data['data'] as $row) {
            $code = trim($row['Code']);
            $bank = $row['Bank'];
            //$bankBranch = $row['BankBranch'];
            $bankBranch = $row['BankBranch'] ?? '';
            $country = $row['Country'];    
            
            $is_true = (int)($row['IFSC'] ?? 0);

            $country_id = isset($countryLookup[strtolower($country)]) ? $countryLookup[strtolower($country)] : null;
            $bank_id = isset($bankLookup[strtolower($bank)]) ? $bankLookup[strtolower($bank)] : $bank;

            DB::table('categories')->upsert(
                [
                    // The data you want to insert or update
                    [
                        'category' => 'SWIFT',
                        'code' => $code,
                        'name' => $bank_id,
                        // 'name' => $bank,
                        'description' => $bankBranch,
                        'country_id' => $country_id,
                        'active' => 1,
                        'is_true' => $is_true,
                    ]
                ],
                ['category', 'code'], // Unique columns (used for checking duplicates)
                ['name', 'description', 'country_id', 'active', 'is_true'] // Columns to update if duplicate is found
            );         

        }
                    
    }
}
