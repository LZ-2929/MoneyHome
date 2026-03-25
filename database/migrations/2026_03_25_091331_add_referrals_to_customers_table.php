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
        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->string('refType')->nullable()->after('addressProof');
            $table->decimal('refMargin', 10, 2)->default(0.00)->after('refType');
            $table->decimal('refPoint', 10, 2)->default(0.00)->after('refMargin');
            $table->decimal('refPerTransaction', 10, 2)->default(0.00)->after('refPoint');
        });


        Schema::table('cash_customers', function (Blueprint $table) {
            $table->string('refType')->nullable()->after('addressProof');
            $table->decimal('refMargin', 10, 2)->default(0.00)->after('refType');
            $table->decimal('refPoint', 10, 2)->default(0.00)->after('refMargin');
            $table->decimal('refPerTransaction', 10, 2)->default(0.00)->after('refPoint');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->dropColumn(['refType', 'refMargin', 'refPoint', 'refPerTransaction']);
        });

        Schema::table('cash_customers', function (Blueprint $table) {
            $table->dropColumn(['refType', 'refMargin', 'refPoint', 'refPerTransaction']);
        });
    }
};
