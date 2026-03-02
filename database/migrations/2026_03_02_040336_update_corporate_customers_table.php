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
            // Drop old fields
            $table->dropColumn(['contact_person', 'mobile_no', 'telephone_no']);

            // General
            $table->boolean('agent')->default(false)->after('customer_code');
            $table->boolean('bank')->default(false)->after('agent');
            $table->string('tradingType')->nullable()->after('bank');
            $table->string('masCustomerType')->nullable()->after('tradingType');

            // Company
            $table->string('type')->default('Private Limited')->after('register_no');
            $table->date('incorporateDate')->nullable()->after('type');
            $table->string('issuingAuthority')->nullable()->after('mc_license_no');
            $table->date('validFrom')->nullable()->after('issuingAuthority');
            $table->date('validTill')->nullable()->after('validFrom');
            $table->boolean('notApplicableUnit')->default(false)->after('unit');

            $table->string('phone1')->nullable()->after('notApplicableUnit');
            $table->string('phone2')->nullable()->after('phone1');
            $table->string('fax')->nullable()->after('phone2');
            $table->text('remarks')->nullable()->after('fax');

            // Representative
            $table->string('repName')->nullable()->after('remarks');
            $table->string('repIc')->nullable()->after('repName');
            $table->string('repNationality')->nullable()->after('repIc');
            $table->date('repDob')->nullable()->after('repNationality');
            $table->string('repIdentifierType')->nullable()->after('repDob');
            $table->date('repDoe')->nullable()->after('repIdentifierType');
            $table->string('repPosition')->nullable()->after('repDoe');
            $table->string('repCountry')->nullable()->after('repPosition');
            $table->string('repAddress1')->nullable()->after('repCountry');
            $table->string('repAddress2')->nullable()->after('repAddress1');
            $table->string('repPostalCode')->nullable()->after('repAddress2');
            $table->string('repUnitNo')->nullable()->after('repPostalCode');
            $table->boolean('repNotApplicable')->default(false)->after('repUnitNo');
            $table->string('repPhoneNumber')->nullable()->after('repNotApplicable');
            $table->string('repFax')->nullable()->after('repPhoneNumber');
            $table->string('repEmail')->nullable()->after('repFax');

            // File uploads
            $table->string('acraCopyFile')->nullable()->after('repEmail');
            $table->string('companyMemorandumFile')->nullable()->after('acraCopyFile');
            $table->string('licenseCopyFile')->nullable()->after('companyMemorandumFile');
        });
    }

    public function down(): void
    {
        Schema::table('corporate_customers', function (Blueprint $table) {
            // Restore dropped columns
            $table->string('contact_person')->nullable();
            $table->string('mobile_no')->nullable();
            $table->string('telephone_no')->nullable();

            // Drop added columns
            $table->dropColumn([
                'agent','bank','tradingType','masCustomerType',
                'type','incorporateDate','issuingAuthority','validFrom','validTill',
                'notApplicableUnit','phone1','phone2','fax','remarks',
                'repName','repPhoneNumber','repIc','repNationality','repDob',
                'repIdentifierType','repDoe','repPosition','repCountry','repAddress1',
                'repAddress2','repPostalCode','repUnitNo','repNotApplicable',
                'repFax','repEmail',
                'acraCopyFile','companyMemorandumFile','licenseCopyFile',
            ]);
        });
    }
};
