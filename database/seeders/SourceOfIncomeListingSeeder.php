<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class SourceOfIncomeListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $sourceOfIncomes = [
            ['category'=>'SOURCE OF INCOME','code'=>'SALARY','name'=>'Salary / Employment Income','description'=>'Salary / Employment Income','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'BUSINESS','name'=>'Business Income','description'=>'Business Income','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'INVESTMENT','name'=>'Investment Income','description'=>'Investment Income','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'SAVINGS','name'=>'Savings','description'=>'Savings','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'PENSION','name'=>'Pension','description'=>'Pension','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'LOAN','name'=>'Loan / Credit','description'=>'Loan / Credit','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'GIFT','name'=>'Gift / Family Support','description'=>'Gift / Family Support','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'PROPERTY','name'=>'Property / Rental Income','description'=>'Property / Rental Income','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SOURCE OF INCOME','code'=>'OTHER','name'=>'Other','description'=>'Other','active'=>1,'country_id'=>null,'is_true'=>0],
        ];

        foreach ($sourceOfIncomes as $sourceOfIncome) {
            Category::updateOrCreate(
                [
                    'category' => 'SOURCE OF INCOME',
                    'code' => $sourceOfIncome['code']
                ],
                $sourceOfIncome // Data to update or create
            );
        } 

    }
}
