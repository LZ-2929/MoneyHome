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
            $table->tinyInteger('customer_type')->nullable()->after('collection_type');  //0 Agent //1 Stock
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->dropColumn('customer_type');
        });
    }
};
