<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('checkouts', function (Blueprint $table) {
            $table->id(); // BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY
            $table->unsignedBigInteger('user_id'); // ID user
            $table->decimal('total_amount', 15, 2); // total harga
            $table->string('payment_method', 50)->nullable(); // midtrans, gopay, kartu
            $table->string('payment_gateway_order_id', 100)->nullable(); // order id dari gateway
            $table->enum('status', ['pending','paid','failed'])->default('pending'); // status pembayaran
            $table->json('items')->nullable(); // detail produk
            $table->timestamps(); // created_at & updated_at

            // optional: foreign key ke tabel users
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('checkouts');
    }
};
