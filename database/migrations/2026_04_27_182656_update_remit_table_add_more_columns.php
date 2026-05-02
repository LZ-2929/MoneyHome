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
            $table->renameColumn('isRemit', 'is_remit');

            $table->tinyInteger('is_suspicious')->default(0)->after('is_remit');
            $table->tinyInteger('payment_status')->default(0)->after('status');
            $table->string('payment_code')->default('')->after('payment_status');

            $table->unsignedBigInteger('agent_id')->default(0)->after('beneficiary_screening_type');
            $table->decimal('agent_rate', 24, 10)->default(0)->after('agent_id');
            $table->decimal('agent_fee', 30, 2)->default(0)->after('agent_rate');
            $table->decimal('agent_amount', 30, 2)->default(0)->after('agent_fee');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->renameColumn('is_remit', 'isRemit');

            $table->dropColumn('is_suspicious');
            $table->dropColumn('payment_status');
            $table->dropColumn('payment_code');
            $table->dropColumn('agent_id');
            $table->dropColumn('agent_rate');
            $table->dropColumn('agent_fee');
            $table->dropColumn('agent_amount');
        });
    }
};
