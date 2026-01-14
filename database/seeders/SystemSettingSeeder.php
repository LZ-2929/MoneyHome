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
                'value' => '0.5',
            ],
            [
                'category' => 'SYSTEM_CONFIG',
                'sub_category' => 'COMMISSION_EXPRESS',
                'value' => '10',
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
