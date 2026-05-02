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

            $table->tinyInteger('collection_type')->nullable()->default(0)->after('remit_type'); //0 is outward by default! 1 is inward

        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->dropColumn('collection_type');
        });
    }
};
