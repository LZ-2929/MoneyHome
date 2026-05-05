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
        Schema::table('currency_rates', function (Blueprint $table) {
            $table->decimal('rate_xe', 24, 10)->default(0)->change();
            $table->decimal('rate_calc', 24, 10)->default(0)->change();
            $table->decimal('rate', 24, 10)->default(0)->change();
            $table->decimal('rate_exchange', 24, 10)->default(0)->change();
            $table->decimal('rate_conversion', 24, 10)->default(0)->change();

            $table->decimal('markup_value', 10, 4)->default(0)->change();
            $table->tinyInteger('markup_type')->default(1)->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
