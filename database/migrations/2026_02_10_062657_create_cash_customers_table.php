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
        Schema::create('cash_customers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('location_id')->constrained();
            $table->string('customer_code');
            $table->string('ic');
            $table->string('name');
            $table->boolean('active')->default(true);
            $table->date('dob');
            $table->string('nationality');
            $table->string('id_type');
            $table->string('country');
            $table->string('postal_code');
            $table->string('address');
            $table->string('address_2')->nullable();
            $table->string('unit')->nullable();
            $table->string('telephone_no');
            $table->string('mobile_no')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cash_customers');
    }
};
