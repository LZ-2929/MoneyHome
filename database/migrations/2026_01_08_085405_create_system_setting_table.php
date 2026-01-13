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
        Schema::create('system_setting', function (Blueprint $table) {
            $table->id();
            $table->string('category', 50);
            $table->string('sub_category', 50);
            $table->string('value', 300)->nullable();
            $table->timestamps();            
            $table->unsignedBigInteger('updated_by')->nullable();  

            $table->unique(['category', 'sub_category']); 
            $table->index(['category']);         
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('system_setting');
    }
};
