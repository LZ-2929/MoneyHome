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
        Schema::table('locations', function (Blueprint $table) {
            
            $table->string('location_code', 20)->unique()->after('id');
            $table->string('address', 255)->nullable()->after('name');
            $table->string('phone', 20)->nullable()->after('address');            
            $table->string('fax', 20)->nullable()->after('phone');            
            $table->string('postal_code', 10)->nullable()->after('fax');   
            $table->unsignedBigInteger('updated_by')->nullable();   
            $table->timestamp('deleted_at')->nullable()->after('updated_by');   
            $table->unsignedBigInteger('deleted_by')->nullable()->after('deleted_at');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('locations', function (Blueprint $table) {
        
            $table->dropUnique(['location_code']);
            $table->dropColumn(['location_code','address', 'postal_code', 'phone', 'fax', 'updated_by', 'deleted_at', 'deleted_by']);

        });
    }
};
