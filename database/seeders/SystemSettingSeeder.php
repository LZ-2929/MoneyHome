<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SystemSetting;

class SystemSettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rows = [
            [
                'category' => 'BASE_CURRENCY',
                'sub_category' => '',
                'value' => 'SGD',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'TAX_PERCENT',
                'value' => '0',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'MASS_TRANS_LIMIT',
                'value' => '6000',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'MAX_PASSWORD_ATTEMPT',
                'value' => '3',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'PASSWORD_VALIDITY',
                'value' => '30',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'COMMISSION_NORMAL',
                'value' => '5',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'COMMISSION_EXPRESS',
                'value' => '10',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'COMMISSION_WALLET',
                'value' => '10',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'RATE_MARGIN',
                'value' => '5',
            ],            
            [
                'category' => 'API_XE',
                'sub_category' => 'API_ID',
                'value' => 'null290550457',
            ],            
            [
                'category' => 'API_XE',
                'sub_category' => 'API_KEY',
                'value' => '27n31lecl22bcihqo04020df26',
            ],                        
            [
                'category' => 'API_XE',
                'sub_category' => 'SYNC_TIME',
                'value' => '',
            ],      
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'COMMISSION_WALLET',
                'value' => '10',
            ],                                 
            [
                'category' => 'BASE_COUNTRY',
                'sub_category' => 'CODE',
                'value' => 'SG',
            ],                                 
        ];

        foreach ($rows as $row) {
            SystemSetting::updateOrCreate(
                [
                    'category' => $row['category'],
                    'sub_category' => $row['sub_category'],
                ],
                [
                    'value' => $row['value'],
                    'updated_by' => null,
                ]
            );
        }
    }
}
