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
    // Pastikan di sini menggunakan Schema, bukan Route!
    Schema::create('courts', function (Blueprint $table) {
        $table->id();
        $table->string('nama');
        $table->text('alamat');
        $table->decimal('lat', 10, 8);
        $table->decimal('lng', 11, 8);
        $table->json('fasilitas');
        $table->string('rating')->default('0');
        $table->string('harga');
        $table->string('lapangan');
        $table->string('jam');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courts');
    }
};
