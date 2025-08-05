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
        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title')->comment('Gallery item title');
            $table->text('description')->nullable()->comment('Description of the work');
            $table->string('image_path')->comment('Path to the gallery image');
            $table->string('category')->comment('Category of work (food_labels, bottle_labels, etc.)');
            $table->boolean('featured')->default(false)->comment('Whether to feature this item');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('category');
            $table->index('featured');
            $table->index(['featured', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('gallery_items');
    }
};