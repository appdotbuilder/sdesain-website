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
        Schema::create('blog_posts', function (Blueprint $table) {
            $table->id();
            $table->string('title')->comment('The blog post title');
            $table->string('slug')->unique()->comment('URL-friendly version of the title');
            $table->text('excerpt')->nullable()->comment('Short description of the post');
            $table->longText('content')->comment('The full blog post content');
            $table->string('featured_image')->nullable()->comment('Featured image path');
            $table->boolean('published')->default(false)->comment('Whether the post is published');
            $table->timestamp('published_at')->nullable()->comment('When the post was published');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('published');
            $table->index('published_at');
            $table->index(['published', 'published_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blog_posts');
    }
};