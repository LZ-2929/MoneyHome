<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class RelationshipListingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $relationships = [

            // Immediate family
            ['category'=>'RELATIONSHIP','code'=>'FATHER','name'=>'FATHER','description'=>'Father','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'MOTHER','name'=>'MOTHER','description'=>'Mother','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'BROTHER','name'=>'BROTHER','description'=>'Brother','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'SISTER','name'=>'SISTER','description'=>'Sister','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'SON','name'=>'SON','description'=>'Son','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'DAUGHTER','name'=>'DAUGHTER','description'=>'Daughter','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'HUSBAND','name'=>'HUSBAND','description'=>'Husband','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'WIFE','name'=>'WIFE','description'=>'Wife','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'PARENT','name'=>'PARENT','description'=>'Parent','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'CHILD','name'=>'CHILD','description'=>'Child','active'=>1,'country_id'=>null,'is_true'=>0],

            // Extended family
            ['category'=>'RELATIONSHIP','code'=>'GRANDFATHER','name'=>'GRANDFATHER','description'=>'Grandfather','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'GRANDMOTHER','name'=>'GRANDMOTHER','description'=>'Grandmother','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'UNCLE','name'=>'UNCLE','description'=>'Uncle','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'AUNT','name'=>'AUNT','description'=>'Aunt','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'COUSIN','name'=>'COUSIN','description'=>'Cousin','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'NEPHEW','name'=>'NEPHEW','description'=>'Nephew','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'NIECE','name'=>'NIECE','description'=>'Niece','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'FATHER IN LAW','name'=>'FATHER IN-LAW','description'=>'Father in law','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'MOTHER IN LAW','name'=>'MOTHER IN-LAW','description'=>'Mother in law','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'BROTHER IN LAW','name'=>'BROTHER IN-LAW','description'=>'Brother in law','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'SISTER IN LAW','name'=>'SISTER IN-LAW','description'=>'Sister in law','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'RELATIVE','name'=>'RELATIVE','description'=>'Relative','active'=>1,'country_id'=>null,'is_true'=>0],

            // Non-family (important for AML)
            ['category'=>'RELATIONSHIP','code'=>'MAID FAMILY','name'=>'MAID FAMILY','description'=>'Maid Family','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'MAID AGENCY','name'=>'MAID AGENCY','description'=>'Maid Agency','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'OLD FOLK HOME','name'=>'OLD FOLK HOME','description'=>'Old Folk Home','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'FRIEND','name'=>'FRIEND','description'=>'Friend','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'RENOVATION CONTRACTOR','name'=>'RENOVATION CONTRACTOR','description'=>'Renovation Contractor','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'TOURIST GUIDE','name'=>'TOURIST GUIDE','description'=>'Tourist Guide','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'EMPLOYER','name'=>'EMPLOYER','description'=>'Employer','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'EMPLOYEE','name'=>'EMPLOYEE','description'=>'Employee','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'BUSINESS PARTNER','name'=>'BUSINESS PARTNER','description'=>'Business Partner','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'CUSTOMER','name'=>'CUSTOMER','description'=>'Customer','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'SUPPLIER','name'=>'SUPPLIER','description'=>'Supplier','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'SELF','name'=>'SELF','description'=>'Self','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'CHARITY','name'=>'CHARITY','description'=>'Charity','active'=>1,'country_id'=>null,'is_true'=>0],
            ['category'=>'RELATIONSHIP','code'=>'OTHER','name'=>'OTHER','description'=>'Other','active'=>1,'country_id'=>null,'is_true'=>0],


        ];

        foreach ($relationships as $relationship) {
            Category::updateOrCreate(
                [
                    'category' => 'RELATIONSHIP',
                    'code' => $relationship['code']
                ],
                $relationship // Data to update or create
            );
        } 

    }
}
