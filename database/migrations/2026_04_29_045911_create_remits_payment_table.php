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
        Schema::create('remits_payment', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('remit_id')->nullable();
            $table->unsignedBigInteger('row_no')->nullable();
            $table->unsignedBigInteger('settlement_id')->nullable();
            $table->decimal('paid_amount', 32, 2)->nullable()->default(0);
            $table->tinyInteger('paid_status')->nullable()->default(0);
            $table->string('paid_mode')->nullable()->default('');

            $table->softDeletes();
            $table->timestamps();

            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            
            $table->unique(['remit_id', 'row_no']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('remits_payment');
    }
};
