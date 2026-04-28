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
            $table->tinyInteger('customer_screening')->default(0)->after('customer_id');
            $table->tinyInteger('beneficiary_screening')->default(0)->after('beneficiary_id');
            $table->unsignedBigInteger('payment_received_by')->default(0)->after('payment_code');
            $table->unsignedBigInteger('branch_id')->default(0)->after('agent_amount');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->dropColumn('customer_screening');
            $table->dropColumn('beneficiary_screening');
            $table->dropColumn('payment_received_by');
            $table->dropColumn('branch_id');
        });
    }
};
