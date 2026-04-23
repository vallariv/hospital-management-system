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
        Schema::create('prescriptions', function (Blueprint $table) {
            $table->id();
            $table->string('doctor');
            $table->unsignedBigInteger('pid')->nullable();
            $table->unsignedBigInteger('appointment_id')->nullable();
            $table->string('fname');
            $table->string('lname');
            $table->date('appdate');
            $table->time('apptime');
            $table->text('disease');
            $table->text('allergy');
            $table->text('prescription');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prescriptions');
    }
};
