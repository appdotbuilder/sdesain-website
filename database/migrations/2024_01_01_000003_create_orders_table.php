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
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('customer_name')->comment('Customer name');
            $table->string('email')->comment('Customer email');
            $table->string('phone')->comment('Customer phone number');
            $table->enum('product_type', ['food_labels', 'bottle_labels', 'packaging_labels', 'custom'])->comment('Type of sticker/label');
            $table->string('size')->comment('Size of the sticker (e.g., 3x3cm, A4, A3)');
            $table->enum('material', ['standard', 'premium'])->comment('Material type');
            $table->enum('finish', ['glossy', 'matte', 'transparent'])->comment('Finish type');
            $table->integer('quantity')->comment('Number of stickers ordered');
            $table->string('design_file')->nullable()->comment('Uploaded design file path');
            $table->text('notes')->nullable()->comment('Additional customer notes');
            $table->enum('status', ['pending', 'processing', 'completed', 'cancelled'])->default('pending')->comment('Order status');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('status');
            $table->index('product_type');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};