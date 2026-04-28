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
        Schema::create('running_numbers', function (Blueprint $table) {
            $table->id();

            $table->string('type', 20);  // REMIT, MONEY_CHANGER, RECEIPT
            $table->string('prefix', 20);      // S, A, W, RS, RA, RW
            $table->string('period', 20)->default(''); // optional: 2026, 202604, etc.
            $table->unsignedBigInteger('current_no')->default(0);
            $table->timestamps();

            $table->unique(['type', 'prefix', 'period']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('running_numbers');
    }
};
