<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class PurposeListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $purposes = [
            ['category'=>'PURPOSE','code'=>'OTHERS','name'=>'OTHERS','description'=>'OTHERS','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'PURPOSE','code'=>'BUYING/SELLING CURRENCY','name'=>'BUYING/SELLING CURRENCY','description'=>'BUYING/SELLING CURRENCY','active'=>1,'country_id'=>null,'is_true'=>1],
            ['category'=>'PURPOSE','code'=>'COURSE FEES','name'=>'COURSE FEES','description'=>'COURSE FEES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'COMPANY INVESTMENT','name'=>'COMPANY INVESTMENT','description'=>'COMPANY INVESTMENT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'DONATION','name'=>'DONATION','description'=>'DONATION','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'EDUCATION','name'=>'EDUCATION','description'=>'EDUCATION','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'EMI PAYMENT FOR REPAYMENT OF LOANS','name'=>'EMI PAYMENTS FOR REPAYMENT OF LOANS','description'=>'EMI PAYMENTS FOR REPAYMENT OF LOANS','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'EXPENSES','name'=>'EXPENSES','description'=>'EXPENSES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'FAMILY MAINTENANCE','name'=>'FAMILY MAINTENANCE','description'=>'FAMILY MAINTENANCE','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'FLIGHT FEES','name'=>'FLIGHT FEES','description'=>'FLIGHT FEES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'GIFT','name'=>'GIFT','description'=>'GIFT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'GOODS AND SERVICES','name'=>'GOODS AND SERVICES','description'=>'GOODS AND SERVICES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'HELP FOR FRIEND','name'=>'HELP FOR FRIEND','description'=>'HELP FOR FRIEND','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'HOSTEL BOARDING FEE','name'=>'HOSTEL BOARDING FEE','description'=>'HOSTEL BOARDING FEE','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'HOUSE LOAN PAYMENT','name'=>'HOUSE LOAN PAYMENT','description'=>'HOUSE LOAN PAYMENT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'INVESTMENT','name'=>'INVESTMENT','description'=>'INVESTMENT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'LEGAL FEES','name'=>'LEGAL FEES','description'=>'LEGAL FEES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'LOAN PURPOSE','name'=>'LOAN PURPOSE','description'=>'LOAN PURPOSE','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'NURSING HOME','name'=>'NURSING HOME','description'=>'NURSING HOME','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR PREMIUM','name'=>'PAYMENTS FOR PREMIUM','description'=>'PAYMENTS FOR PREMIUM','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR MUTUAL FUND','name'=>'PAYMENTS FOR MUTUAL FUND','description'=>'PAYMENTS FOR MUTUAL FUND','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR SOCIETY MAINTENANCE BILLS','name'=>'PAYMENTS FOR SOCIETY MAINTENANCE BILLS','description'=>'PAYMENTS FOR SOCIETY MAINTENANCE BILLS','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR PURCHASE OF RESIDENTIAL PROPERTY','name'=>'PAYMENTS FOR PURCHASE OF RESIDENTIAL PROPERTY','description'=>'PAYMENTS FOR PURCHASE OF RESIDENTIAL PROPERTY','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR MEDICAL TREATMENT OF DEPENDENTS','name'=>'PAYMENT FOR MEDICAL TREATMENT OF DEPENDENTS','description'=>'PAYMENT FOR MEDICAL TREATMENT OF DEPENDENTS','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT TOWARDS HOTEL ACCOMODATION','name'=>'PAYMENT TOWARDS HOTEL ACCOMODATION','description'=>'PAYMENT TOWARDS HOTEL ACCOMODATION','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR TRAVEL','name'=>'PAYMENTS FOR TRAVEL','description'=>'PAYMENTS FOR TRAVEL','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR INVESTMENT IN SHARES/DEBENTURES','name'=>'PAYMENTS FOR INVESTMENT IN SHARES/DEBENTURES','description'=>'PAYMENTS TO BANKER FOR INVESTMENT IN SHARES/DEBENTURES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PAYMENT FOR UTILITY SERVICES','name'=>'PAYMENTS FOR UTILITY SERVICES','description'=>'PAYMENTS FOR UTILITY SERVICES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PROPERTY DOWNPAYMENT','name'=>'PROPERTY DOWNPAYMENT','description'=>'PROPERTY DOWNPAYMENT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PROPERTY INSTALLMENT','name'=>'PROPERTY INSTALLMENT','description'=>'PROPERTY INSTALLMENT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'PROPERTY STAMP FEES','name'=>'PROPERTY STAMP FEES','description'=>'PROPERTY STAMP FEES','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SALARY','name'=>'SALARY','description'=>'SALARY','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SAVINGS','name'=>'SAVINGS','description'=>'SAVINGS','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SCHOOL FEE','name'=>'SCHOOL FEE','description'=>'SCHOOL FEE','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SEND TO CREW MEMBER BANK ACCOUNT','name'=>'SEND TO CREW MEMBER BANK ACCOUNT','description'=>'SEND TO CREW MEMBER BANK ACCOUNT','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SEND TO CREW MEMBER FAMILY','name'=>'SEND TO CREW MEMBER FAMILY','description'=>'SEND TO CREW MEMBER FAMILY','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SEND TO MAID BANK ACC','name'=>'SEND TO MAID BANK ACC','description'=>'SEND TO MAID BANK ACC','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'SEND TO MAID FAMILY BANK ACC','name'=>'SEND TO MAID FAMILY BANK ACC','description'=>'SEND TO MAID FAMILY BANK ACC','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'TRADE TRANSACTION','name'=>'TRADE TRANSACTION','description'=>'TRADE TRANSACTION','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'PURPOSE','code'=>'TUITION FEE','name'=>'TUITION FEE','description'=>'TUITION FEE','active'=>1,'country_id'=>null,'is_true'=>0],
        ];

        foreach ($purposes as $purpose) {
            Category::updateOrCreate(
                [
                    'category' => 'PURPOSE',
                    'code' => $purpose['code']
                ],
                $purpose // Data to update or create
            );
        } 


    }
}
