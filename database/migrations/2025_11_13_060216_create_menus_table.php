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
        Schema::create('menus', function (Blueprint $table) {
            $table->id();
            $table->string('name', 50);
            $table->integer('parent_id')->default(0);
            $table->tinyInteger('menu_type')->default(0);
            $table->string('url', 100)->default('');
            $table->string('menu_icon',80)->default('');
            $table->string('status', 1)->default('A');
            $table->tinyInteger('display_order')->default('50');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('menus');
    }
};
