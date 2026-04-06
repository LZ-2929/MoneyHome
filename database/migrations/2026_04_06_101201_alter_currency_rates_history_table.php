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
      Schema::table('currency_rates_history', function (Blueprint $table) {
        // Add new columns
        $table->decimal('rate_exchange', 24, 10)->nullable()->after('rate');
        $table->decimal('rate_conversion', 24, 10)->nullable()->after('rate_exchange');

        // Modify existing columns to 10 decimal
        $table->decimal('rate_xe', 24, 10)->change();
        $table->decimal('rate_calc', 24, 10)->change();
        $table->decimal('rate', 24, 10)->change();
     });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('currency_rates_history', function (Blueprint $table) {

            $table->dropColumn(['rate_exchange', 'rate_conversion']);

        });
    }
};
