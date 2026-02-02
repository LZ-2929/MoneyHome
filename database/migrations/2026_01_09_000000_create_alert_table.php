<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alerts', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255); // required
            $table->string('nric', 50)->nullable();
            $table->string('nationality', 100)->nullable();
            $table->string('country', 100)->nullable();
            $table->enum('type', ['Corporate', 'Individual'])->nullable();
            $table->date('dob')->nullable();
            $table->string('description', 500)->nullable();
            $table->timestamps();
        });

    }

    public function down(): void
    {
        Schema::dropIfExists('alerts');
    }
};
?>