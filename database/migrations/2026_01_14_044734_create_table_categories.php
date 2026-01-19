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
        Schema::create('categories', function (Blueprint $table) {
            $table->id();

            $table->string('category', 50);
            $table->string('code', 50);
            $table->string('name', 255);
            $table->string('description', 500)->nullable();
            $table->boolean('active')->default(true);

            // Only for SWIFT (nullable for others)
            // $table->string('branch', 100)->nullable();
            $table->unsignedBigInteger('country_id')->nullable();
            
            // SWIFT -> is_IFSC, PURPOSE -> isWebAllowed (store in single column)
            $table->boolean('is_true')->default(false);

            $table->unsignedBigInteger('created_by')->nullable();
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->unsignedBigInteger('deleted_by')->nullable();
            $table->softDeletes();

            $table->timestamps();            

            $table->index(['category']);
            $table->index(['category', 'active']);    
            $table->unique(['category', 'code']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
