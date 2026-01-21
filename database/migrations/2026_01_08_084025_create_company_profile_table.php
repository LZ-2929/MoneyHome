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
        Schema::create('company_profile', function (Blueprint $table) {
            $table->id();
            $table->string('company_name', 100);
            $table->string('address', 150);
            $table->string('address2', 150)->nullable();
            $table->string('postal_code', 10);
            $table->string('country', 50);
            $table->string('email', 50);
            $table->string('url', 150)->nullable();
            $table->string('business_reg_no', 50);
            $table->string('license_no', 50);
            $table->timestamps();            
            $table->unsignedBigInteger('updated_by')->nullable();                        
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('company_profile');
    }
};
