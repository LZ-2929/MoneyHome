<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class EmploymentClassListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employments = [
            ['category'=>'EMPLOYMENT TYPE','code'=>'FULL TIME','name'=>'FULL TIME','description'=>'FULL TIME','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT TYPE','code'=>'PART TIME','name'=>'PART TIME','description'=>'PART TIME','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT TYPE','code'=>'SELF EMPLOYED','name'=>'SELF EMPLOYED','description'=>'SELF EMPLOYED','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT TYPE','code'=>'UNEMPLOYED','name'=>'UNEMPLOYED','description'=>'UNEMPLOYED','active'=>1,'country_id'=>null,'is_true'=>0],
        ];
        foreach ($employments as $employment) {
            Category::updateOrCreate(
                [
                    'category' => 'EMPLOYMENT TYPE',
                    'code' => $employment['code']
                ],
                $employment // Data to update or create
            );
        } 
    }
}
