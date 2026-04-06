<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class SettlementModeListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settlements = [
            ['category'=>'SETTLEMENT','code'=>'PAYNOW','name'=>'PAYNOW','description'=>'PAYNOW','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SETTLEMENT','code'=>'CASH','name'=>'CASH','description'=>'CASH','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SETTLEMENT','code'=>'BANK TRANSFER','name'=>'BANK TRANSFER','description'=>'Bank Transfer (includes FAST)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SETTLEMENT','code'=>'NETS','name'=>'NETS','description'=>'NETS','active'=>1,'country_id'=>null,'is_true'=>0],
        ];

        foreach ($settlements as $settlement) {
            Category::updateOrCreate(
                [
                    'category' => 'SETTLEMENT',
                    'code' => $settlement['code']
                ],
                $settlement // Data to update or create
            );
        }  

    }
}
