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
        Schema::create('currency_rates_history', function (Blueprint $table) {
            $table->id();
            $table->date('rate_date')->comment('Date of Rates'); 
            $table->unsignedBigInteger('currency_id');
            $table->unsignedBigInteger('branch_id');
            $table->boolean('markup_type')->default(true)->comment('1 = percent, 0 = point');
            $table->decimal('markup_value', 10, 4)->default(0);
            $table->boolean('math_type')->default(true)->comment('1 = multiply, 0 = division');
            $table->decimal('rate_xe', 20,8)->default(0);
            $table->decimal('rate_calc', 20,8)->default(0);
            $table->decimal('rate', 20,8)->default(0);
            $table->boolean('use_xe')->default(true);
            $table->boolean('active')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->unsignedBigInteger('deleted_by')->nullable();

            $table->unique(['rate_date', 'currency_id', 'branch_id']);
            
            $table->index(['rate_date', 'branch_id']);  
            $table->index(['rate_date', 'branch_id', 'currency_id']);  
            $table->index(['rate_date', 'active']); 
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('currency_rates_history');
    }
};
