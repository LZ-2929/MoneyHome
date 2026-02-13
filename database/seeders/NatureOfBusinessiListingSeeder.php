<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class NatureOfBusinessiListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $natureOfBusinesses = [

            // LOW RISK
            ['category'=>'NATURE OF BUSINESS','code'=>'AGRICULTURE','name'=>'Agriculture / Farming','description'=>'Agriculture / Farming','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'MANUFACTURING','name'=>'Manufacturing','description'=>'Manufacturing','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'WHOLESALE TRADE','name'=>'Wholesale Trade','description'=>'Wholesale Trade','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'RETAIL TRADE','name'=>'Retail Trade','description'=>'Retail Trade','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'CONSTRUCTION','name'=>'Construction','description'=>'Construction','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'TRANSPORT LOGISTICS','name'=>'Transportation & Logistics','description'=>'Transportation & Logistics','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'INFORMATION TECHNOLOGY','name'=>'Information Technology','description'=>'Information Technology','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'PROFESSIONAL SERVICES','name'=>'Professional Services','description'=>'Professional Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'CONSULTANCY SERVICES','name'=>'Consultancy Services','description'=>'Consultancy Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'EDUCATION SERVICES','name'=>'Education Services','description'=>'Education Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'HEALTHCARE SERVICES','name'=>'Healthcare Services','description'=>'Healthcare Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'FOOD BEVERAGE','name'=>'Restaurant / Food & Beverage','description'=>'Restaurant / Food & Beverage','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'FITNESS WELLNESS','name'=>'Fitness Center / Wellness','description'=>'Fitness Center / Wellness','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'INTERIOR DESIGN','name'=>'Interior Design','description'=>'Interior Design','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'MARKETING ADVERTISING','name'=>'Marketing / Advertising','description'=>'Marketing / Advertising','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'LEGAL SERVICES','name'=>'Legal Services','description'=>'Legal Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'ACCOUNTING TAX','name'=>'Accounting / Tax Services','description'=>'Accounting / Tax Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'AUTOMOTIVE','name'=>'Automotive Sales / Service','description'=>'Automotive Sales / Service','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'HOTEL ACCOMMODATION','name'=>'Hotel / Accommodation','description'=>'Hotel / Accommodation','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'MEDIA CREATIVE','name'=>'Media / Creative','description'=>'Media / Creative','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'ENGINEERING_SERVICES','name'=>'Engineering Services','description'=>'Engineering Services','active'=>1,'country_id'=>null,'is_true'=>0],

            // MEDIUM RISK (still is_true = 0)
            ['category'=>'NATURE OF BUSINESS','code'=>'REAL ESTATE','name'=>'Real Estate','description'=>'Real Estate','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'IMPORT EXPORT','name'=>'Import / Export','description'=>'Import / Export','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'TRAVEL TOURISM','name'=>'Travel & Tourism','description'=>'Travel & Tourism','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'INSURANCE SERVICES','name'=>'Insurance Services','description'=>'Insurance Services','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'ENTERTAINMENT EVENTS','name'=>'Entertainment & Events','description'=>'Entertainment & Events','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'TELECOMMUNICATIONS','name'=>'Telecommunications','description'=>'Telecommunications','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'ECOMMERCE','name'=>'E-Commerce / Online Business','description'=>'E-Commerce / Online Business','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'JEWELLERY TRADING','name'=>'Jewellery Trading','description'=>'Jewellery Trading','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'NATURE OF BUSINESS','code'=>'SHIPPING MARITIME','name'=>'Shipping / Maritime Services','description'=>'Shipping / Maritime Services','active'=>1,'country_id'=>null,'is_true'=>0],

            // HIGH RISK (is_true = 1)
            ['category'=>'NATURE OF BUSINESS','code'=>'MONEY SERVICES','name'=>'Money Services Business','description'=>'Money Services Business','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'PAYMENT SERVICES','name'=>'Payment Services Provider','description'=>'Payment Services Provider','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'CRYPTO DIGITAL_ASSETS','name'=>'Cryptocurrency / Digital Assets','description'=>'Cryptocurrency / Digital Assets','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'PRECIOUS METALS','name'=>'Precious Metals Trading','description'=>'Precious Metals Trading','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'INVESTMENT COMPANY','name'=>'Investment Company','description'=>'Investment Company','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'FUND MANAGEMENT','name'=>'Fund Management','description'=>'Fund Management','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'NATURE OF BUSINESS','code'=>'CHARITY NGO','name'=>'Charitable / NGO / Non-Profit','description'=>'Charitable / NGO / Non-Profit','active'=>1,'country_id'=>null,'is_true'=>1],

        ];

        foreach ($natureOfBusinesses as $natureOfBusiness) {
            Category::updateOrCreate(
                [
                    'category' => 'NATURE OF BUSINESS',
                    'code' => $natureOfBusiness['code']
                ],
                $natureOfBusiness // Data to update or create
            );
        } 

    }
}
