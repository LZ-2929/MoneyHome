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
        Schema::table('cash_customers', function (Blueprint $table) {
            $table->string('MASType')->nullable()->after('mobile_no');
            $table->text('pendingRemarks')->nullable()->after('MASType');
            $table->string('employmentType')->nullable()->after('pendingRemarks');
            $table->string('sourceOfIncome')->nullable()->after('employmentType');
            $table->string('occupation')->nullable()->after('sourceOfIncome');
            $table->decimal('monthlyIncome', 10, 2)->default(0.00)->after('occupation');
            $table->string('companyName')->nullable()->after('monthlyIncome');
            $table->decimal('creditLimit', 10, 2)->default(0.00)->after('companyName');
            $table->string('employmentAddress')->nullable()->after('creditLimit');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cash_customers', function (Blueprint $table) {
            $table->dropColumn([
                'MASType',
                'pendingRemarks',
                'employmentType',
                'sourceOfIncome',
                'occupation',
                'monthlyIncome',
                'companyName',
                'creditLimit',
                'employmentAddress',
            ]);

        });
    }
};
