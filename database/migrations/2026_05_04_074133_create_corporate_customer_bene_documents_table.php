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
        Schema::create('corporate_customer_bene_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('corporate_customer_beneficiary_id')->constrained('corporate_customer_beneficiaries', 'id', 'corc_beneficiary_fk');
            $table->string('path');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('corporate_customer_bene_documents');
    }
};
