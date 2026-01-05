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
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name', 50);
            $table->string('access_right', 300)->default('');
            $table->string('url', 50)->default('');
            $table->integer('default_menu')->default(0);
            $table->string('status', 1)->default('A');
            $table->timestamp('created_dt')->nullable();
            $table->integer('created_by')->default(0);
            $table->timestamp('updated_dt')->nullable();
            $table->integer('updated_by')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('roles');
    }
};
