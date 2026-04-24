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
        Schema::create('remits', function (Blueprint $table) {
            $table->id();
            
            $table->string('remit_code')->unique();

            $table->unsignedBigInteger('customer_id')->nullable();


            $table->unsignedBigInteger('useBase')->default(0); // SGD amount or not

            // ===== BUY =====
            $table->unsignedBigInteger('buy_curr');
            $table->decimal('buy_amount', 24, 2)->default(0);

            // ===== SELL =====
            $table->unsignedBigInteger('sell_curr');
            $table->decimal('sell_amount', 24, 2)->default(0);

            // ===== RATES =====
            $table->tinyInteger('rate_type')->default(0); //0 exchange 1 conversion
            $table->decimal('rate_exchange', 24, 10)->default(0);
            $table->decimal('rate_conversion', 24, 10)->default(0);

            // ===== SERVICE CHARGE =====
            $table->tinyInteger('service_type'); //0 normal //1 express
            $table->decimal('service_fee', 18, 2)->default(0);

            $table->decimal('total_amount', 24, 2)->default(0);

            $table->tinyInteger('status')->default(0); // 0 draft, 1 pending, 2 approved, 3 rejected, 4 cancelled
                        
            $table->text('remarks')->nullable();

            $table->softDeletes();
            $table->timestamps();

            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();


            // ===== CUSTOMER =====            
            $table->string('customer_code', 50)->nullable();
            $table->string('customer_name', 150)->nullable();
            $table->string('customer_nric', 30)->nullable();
            $table->string('customer_mobile_no', 50)->nullable();

            $table->string('customer_nationality_name')->nullable();
            $table->text('customer_address')->nullable();


            // ===== BENEFICIARY =====
            $table->unsignedBigInteger('beneficiary_id')->nullable(); // reference only

            $table->string('beneficiary_name')->nullable();
            $table->string('beneficiary_mobile_no', 50)->nullable();

            $table->text('beneficiary_address')->nullable();
            $table->string('beneficiary_postal_code', 20)->nullable();

            $table->unsignedBigInteger('beneficiary_country_id')->nullable(); // reference only
            $table->string('beneficiary_country_name')->nullable();

            // ===== BANK =====
            $table->unsignedBigInteger('beneficiary_bank_id')->nullable();
            $table->string('beneficiary_bank_name')->nullable();

            $table->string('beneficiary_bank_branch')->nullable();
            $table->string('beneficiary_bank_account_number', 50)->nullable();

            $table->unsignedBigInteger('beneficiary_swiftcode_id')->nullable();
            $table->string('beneficiary_swiftcode')->nullable();

            // ===== OTHER DETAILS =====
            $table->unsignedBigInteger('beneficiary_relationship_id')->nullable();
            $table->string('beneficiary_relationship')->nullable();

            $table->unsignedBigInteger('beneficiary_source_of_fund_id')->nullable();
            $table->string('beneficiary_source_of_fund')->nullable();

            $table->unsignedBigInteger('beneficiary_screening_type_id')->nullable();
            $table->string('beneficiary_screening_type')->nullable();            


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('remits');
    }
};
