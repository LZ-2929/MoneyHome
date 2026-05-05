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
        Schema::create('screenings', function (Blueprint $table) {
            $table->id();

            // Entity snapshot: customer or beneficiary
            $table->tinyInteger('customer_type')->nullable()->comment('0=cash, 1=corporate');
            
            $table->unsignedBigInteger('entity_id')->nullable();
            $table->string('entity_name')->nullable();
            $table->date('entity_dob')->nullable();
            $table->string('entity_identifier')->nullable();
            $table->string('entity_ic')->nullable();
            $table->text('entity_address')->nullable();

            $table->string('entity_country_code', 10)->nullable();
            $table->string('entity_nationality_code', 10)->nullable();

            $table->string('entity_bank_name')->nullable();
            $table->string('entity_bank_account')->nullable();

            $table->boolean('is_bene')->default(false)->comment('0=customer, 1=beneficiary');
            $table->boolean('is_manual')->default(false);

            $table->unsignedBigInteger('remit_id')->nullable();

            // Screening result
            $table->string('category')->nullable();
            $table->decimal('score_min', 8, 2)->nullable();
            $table->decimal('score_match', 8, 2)->nullable();
            $table->decimal('score_max', 8, 2)->nullable();

            $table->unsignedBigInteger('country_id')->nullable();
            $table->string('country_name')->nullable();

            $table->json('request_payload')->nullable();
            $table->json('response_payload')->nullable();

            $table->dateTime('screened_at')->nullable();
            $table->text('result_text')->nullable();

            $table->string('provider')->nullable();

            // API/process status
            $table->tinyInteger('status')->default(0)->comment('0=pending, 1=success, 2=failed');
            $table->text('error_message')->nullable();

            // Approval
            $table->tinyInteger('approved_status')->default(0)->comment('0=new, 1=approved, 2=rejected');
            $table->dateTime('approved_dt')->nullable();
            $table->unsignedBigInteger('approved_by')->nullable();

            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index('remit_id');
            $table->index(['entity_id', 'is_bene']);
            $table->index('approved_status');
            $table->index('status');
            $table->index('provider');
            $table->index('screened_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('screenings');
    }
};
