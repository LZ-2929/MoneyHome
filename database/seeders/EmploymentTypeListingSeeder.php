<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class EmploymentTypeListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employments = [
            ['category'=>'EMPLOYMENT','code'=>'EMPLOYED (EP)','name'=>'Employed - Employment Pass','description'=>'Employed - Employment Pass','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'EMPLOYED (S Pass)','name'=>'Employed - S Pass','description'=>'Employed - S Pass','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'EMPLOYED (MIGRANT)','name'=>'Employed - Migrant Worker','description'=>'Employed - Migrant Worker','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'EMPLOYED (DOMESTIC)','name'=>'Employed - Domestic Worker','description'=>'Employed - Domestic Worker','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'EMPLOYED (ARTISTE)','name'=>'Employed - Performing Artiste','description'=>'Employed - Performing Artiste','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'SELF EMPLOYED','name'=>'Self Employed / Entrepreneur','description'=>'Self Employed / Entrepreneur','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'STUDENT','name'=>'Student','description'=>'Student','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'UNEMPLOYED','name'=>'Unemployed','description'=>'Unemployed','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'RETIRED','name'=>'Retired','description'=>'Retired','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'HOUSEWIFE/HOMEMAKER','name'=>'Homemaker / Housewife','description'=>'Homemaker','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'EMPLOYMENT','code'=>'OTHER','name'=>'Other','description'=>'Other','active'=>1,'country_id'=>null,'is_true'=>0],
        ];
        foreach ($employments as $employment) {
            Category::updateOrCreate(
                [
                    'category' => 'EMPLOYMENT',
                    'code' => $employment['code']
                ],
                $employment // Data to update or create
            );
        }  
    }
}
