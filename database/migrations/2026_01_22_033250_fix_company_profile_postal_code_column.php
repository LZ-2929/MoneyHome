<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // If old column exists, and new one doesn't yet, rename it
        if (
            Schema::hasColumn('company_profile', 'postalCode') &&
            !Schema::hasColumn('company_profile', 'postal_code')
        ) {
            Schema::table('company_profile', function (Blueprint $table) {
                $table->renameColumn('postalCode', 'postal_code');
            });
        }
    }

    public function down(): void
    {
        // rollback: rename back only if needed
        if (
            Schema::hasColumn('company_profile', 'postal_code') &&
            !Schema::hasColumn('company_profile', 'postalCode')
        ) {
            Schema::table('company_profile', function (Blueprint $table) {
                $table->renameColumn('postal_code', 'postalCode');
            });
        }
    }
};
