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
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('pid')->nullable(); // Patient ID mapped to User ID
            $table->string('fname');
            $table->string('lname');
            $table->string('gender');
            $table->string('email');
            $table->string('contact');
            $table->string('doctor');
            $table->integer('docFees');
            $table->date('appdate');
            $table->time('apptime');
            $table->integer('userStatus')->default(1);
            $table->integer('doctorStatus')->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
