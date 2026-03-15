<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('corporate_customer_beneficiaries', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('corporate_customer_id');
            $table->string('beneType')->nullable();
            $table->string('name');
            $table->string('mobile_no')->nullable();
            $table->string('country')->nullable();
            $table->string('address')->nullable();
            $table->string('postalCode')->nullable();
            $table->string('bankName')->nullable();
            $table->string('swiftCode')->nullable();
            $table->string('bankBranch')->nullable();
            $table->string('bankAccountNumber')->nullable();
            $table->string('relationship')->nullable();
            $table->string('sourceOfFund')->nullable();
            $table->string('screeningType')->nullable();
            $table->timestamps();

            $table->foreign('corporate_customer_id')
                ->references('id')->on('corporate_customers')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down()
    {
        Schema::dropIfExists('corporate_customer_beneficiaries');
    }
};
