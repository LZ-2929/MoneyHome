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
            ['category'=>'SETTLEMENT','code'=>'BANK TRANSFER/PAYNOW','name'=>'BANK TRANSFER/PAYNOW','description'=>'Bank Transfer (include FAST and PayNow)','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'SETTLEMENT','code'=>'CASH','name'=>'CASH','description'=>'CASH','active'=>1,'country_id'=>null,'is_true'=>0],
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
