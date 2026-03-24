<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class IdentifierListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $identifiers = [
            ['category'=>'IDENTIFIER','code'=>'SINGAPOREAN (NRIC)','name'=>'SINGAPOREAN (NRIC)','description'=>'SINGAPOREAN (NRIC)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'PERMANENT RESIDENT (NRIC)','name'=>'PERMANENT RESIDENT (NRIC)','description'=>'PERMANENT RESIDENT (NRIC)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'EMPLOYMENT PASS (FIN)','name'=>'EMPLOYMENT PASS (FIN)','description'=>'EMPLOYMENT PASS (FIN)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'S PASS (FIN)','name'=>'S PASS (FIN)','description'=>'S PASS (FIN)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'WORK PERMIT (FIN)','name'=>'WORK PERMIT (FIN)','description'=>'WORK PERMIT (FIN)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'PASSPORT (FOREIGNER)','name'=>'PASSPORT (FOREIGNER)','description'=>'PASSPORT (FOREIGNER)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'MALAYSIAN IC','name'=>'MALAYSIAN IC','description'=>'MALAYSIAN IC','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'DRIVING LICENSE','name'=>'DRIVING LICENSE','description'=>'DRIVING LICENSE','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'IDENTIFIER','code'=>'OTHERS','name'=>'OTHERS','description'=>'OTHERS','active'=>1,'country_id'=>null,'is_true'=>0],
        ];
        foreach ($identifiers as $identify) {
            Category::updateOrCreate(
                [
                    'category' => 'IDENTIFIER',
                    'code' => $identify['code']
                ],
                $identify // Data to update or create
            );
        } 
    }
}
