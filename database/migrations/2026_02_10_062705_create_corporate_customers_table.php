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
        Schema::create('corporate_customers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('location_id')->constrained();
            $table->string('customer_code');
            $table->string('name');
            $table->boolean('active')->default(true);
            $table->string('register_no');
            $table->string('mc_license_no');
            $table->string('contact_person');
            $table->string('email');
            $table->string('mobile_no')->nullable();
            $table->string('country');
            $table->string('postal_code');
            $table->string('address');
            $table->string('address_2')->nullable();
            $table->string('unit')->nullable();
            $table->string('telephone_no');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('corporate_customers');
    }
};
