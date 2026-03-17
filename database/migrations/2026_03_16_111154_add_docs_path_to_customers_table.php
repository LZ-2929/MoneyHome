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
        Schema::table('cash_customers', function (Blueprint $table) {
            $table->string('nricFront')->nullable()->after('employmentAddress');
            $table->string('nricBack')->nullable()->after('nricFront');
            $table->string('customerPhoto')->nullable()->after('nricBack');
            $table->string('momDocument')->nullable()->after('customerPhoto');
            $table->string('addressProof')->nullable()->after('momDocument');
        });

        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->string('nricFront')->nullable()->after('licenseCopyFile');
            $table->string('nricBack')->nullable()->after('nricFront');
            $table->string('customerPhoto')->nullable()->after('nricBack');
            $table->string('momDocument')->nullable()->after('customerPhoto');
            $table->string('addressProof')->nullable()->after('momDocument');
        });

        Schema::create('cash_customer_additional_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cash_customer_id')->constrained();
            $table->string('path');
            $table->timestamps();
        });

        Schema::create('corporate_customer_additional_documents', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('corporate_customer_id');
            // Auto referencing too long need to manually declare
            $table->foreign('corporate_customer_id', 'fk_cc_add_docs_customer')
                    ->references('id')
                    ->on('corporate_customers')
                    ->cascadeOnDelete();
            $table->string('path');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('cash_customers', function (Blueprint $table) {
            $table->dropColumn('nricFront');
            $table->dropColumn('nricBack');
            $table->dropColumn('customerPhoto');
            $table->dropColumn('momDocument');
            $table->dropColumn('addressProof');
        });

        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->dropColumn('nricFront');
            $table->dropColumn('nricBack');
            $table->dropColumn('customerPhoto');
            $table->dropColumn('momDocument');
            $table->dropColumn('addressProof');
        });

        Schema::dropIfExists('cash_customer_additional_documents');
        Schema::dropIfExists('corporate_customer_additional_documents');
    }
};
