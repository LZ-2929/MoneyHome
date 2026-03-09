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
            $table->string('register_no')->nullable()->change();
            $table->string('mc_license_no')->nullable()->change();
            $table->string('email')->nullable()->change();

        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->dropColumn(['register_no', 'mc_license_no', 'email']);
        });
    }
};
