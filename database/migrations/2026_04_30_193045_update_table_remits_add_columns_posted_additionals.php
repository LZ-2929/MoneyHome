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
            $table->dateTime('posted_at')->nullable()->after('posted');
            $table->unsignedBigInteger('posted_by')->nullable()->after('posted_at');
            $table->tinyInteger('posted_source_type')->nullable()->after('posted_by');  //0 Agent //1 Stock
            $table->unsignedBigInteger('posted_source_id')->nullable()->after('posted_source_type');
            $table->tinyInteger('posted_status')->nullable()->after('posted_source_id');  //0 not done 1 processing 2 done
            $table->unsignedBigInteger('customer_screening_result_id')->nullable()->after('customer_screening');
            $table->unsignedBigInteger('beneficiary_screening_result_id')->nullable()->after('beneficiary_screening');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('remits', function (Blueprint $table) {
            $table->dropColumn('posted_at');
            $table->dropColumn('posted_by');
            $table->dropColumn('posted_source_type');
            $table->dropColumn('posted_source_id');
            $table->dropColumn('posted_status');
            $table->dropColumn('customer_screening_result_id');
            $table->dropColumn('beneficiary_screening_result_id');
        });
    }
};
