<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->string('remit_code')->nullable()->change();
            $table->bigInteger('buy_curr')->nullable()->default(0)->change();
            $table->bigInteger('sell_curr')->nullable()->default(0)->change();

            $table->tinyInteger('remit_type')->nullable()->default(0)->after('remit_code'); //0 is outward by default! 1 is inward
            $table->unsignedBigInteger('purpose_id')->nullable()->after('beneficiary_bank_account_number');
            $table->string('purpose')->nullable()->after('purpose_id');               
            $table->tinyInteger('isRemit')->nullable()->default(1)->after('beneficiary_screening_type'); //1 remittance 0 money changes
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            //alter for trans code 'A0000001'
            $table->string('remit_code')->nullable(false)->change();
            $table->bigInteger('buy_curr')->nullable(false)->default(null)->change();
            $table->bigInteger('sell_curr')->nullable(false)->default(null)->change();
            
            //add new columns
            $table->dropColumn('remit_type');
            $table->dropColumn('purpose_id');
            $table->dropColumn('purpose');
            $table->dropColumn('isRemit');
        });
    }
};
