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
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Customer name');
            $table->string('company')->nullable()->comment('Customer company');
            $table->text('content')->comment('Testimonial content');
            $table->string('avatar')->nullable()->comment('Customer avatar image path');
            $table->integer('rating')->default(5)->comment('Rating out of 5');
            $table->boolean('featured')->default(false)->comment('Whether to feature this testimonial');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('featured');
            $table->index('rating');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('testimonials');
    }
};