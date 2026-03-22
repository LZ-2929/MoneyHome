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
        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->boolean('contact_as_rep')->default(true)->after('repEmail');
            // Contact
            $table->string('contactName')->nullable()->after('contact_as_rep');
            $table->string('contactIc')->nullable()->after('contactName');
            $table->string('contactNationality')->nullable()->after('contactIc');
            $table->date('contactDob')->nullable()->after('contactNationality');
            $table->string('contactIdentifierType')->nullable()->after('contactDob');
            $table->date('contactDoe')->nullable()->after('contactIdentifierType');
            $table->string('contactPosition')->nullable()->after('contactDoe');
            $table->string('contactCountry')->nullable()->after('contactPosition');
            $table->string('contactAddress1')->nullable()->after('contactCountry');
            $table->string('contactAddress2')->nullable()->after('contactAddress1');
            $table->string('contactPostalCode')->nullable()->after('contactAddress2');
            $table->string('contactUnitNo')->nullable()->after('contactPostalCode');
            $table->boolean('contactNotApplicable')->default(false)->after('contactUnitNo');
            $table->string('contactPhoneNumber')->nullable()->after('contactNotApplicable');
            $table->string('contactFax')->nullable()->after('contactPhoneNumber');
            $table->string('contactEmail')->nullable()->after('contactFax');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('corporate_customers', function (Blueprint $table) {
            $table->dropColumn([                
                'contactName','contactPhoneNumber','contactIc','contactNationality','contactDob',
                'contactIdentifierType','contactDoe','contactPosition','contactCountry','contactAddress1',
                'contactAddress2','contactPostalCode','contactUnitNo','contactNotApplicable',
                'contactFax','contactEmail'
            ]);
        });
    }
};
