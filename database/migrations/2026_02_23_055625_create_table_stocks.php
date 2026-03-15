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
        Schema::create('stocks', function (Blueprint $table) {
            $table->id();

            $table->date('purchased_date')->index();
            $table->string('stock_code', 50)->unique();

            $table->unsignedBigInteger('agent_id');

            $table->unsignedBigInteger('sell_curr');
            $table->decimal('sell_amount', 32, 8);
            $table->decimal('sell_rate', 20, 10)->default(1);

            $table->unsignedBigInteger('buy_curr');
            $table->decimal('buy_amount', 32, 8);
            $table->decimal('buy_rate', 20, 10);

            $table->decimal('display_rate', 20, 10)->default(0);
            $table->decimal('balance', 32, 8)->default(0)->comment('initial should be same as buy_amount, and use this for deduction');

            $table->unsignedTinyInteger('status')->default(0)->comment('0=Pending, 1=Open, 2=Closed');

            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();


            $table->softDeletes();
            $table->timestamps();

            $table->index(['status']);
            $table->index(['sell_curr']);
            $table->index(['buy_curr']);
            $table->index(['agent_id']);

            $table->index(['sell_curr', 'status']);
            $table->index(['buy_curr', 'status']);
            $table->index(['agent_id', 'status']);            

            $table->index(['sell_curr', 'status', 'purchased_date']);
            $table->index(['buy_curr', 'status', 'purchased_date']);
            $table->index(['agent_id', 'status', 'purchased_date']);            
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stocks');
    }
};
