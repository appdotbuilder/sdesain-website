<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\GalleryItem>
 */
class GalleryItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['food_labels', 'bottle_labels', 'packaging_labels', 'custom'];
        
        return [
            'title' => fake()->sentence(4, true),
            'description' => fake()->optional()->sentence(8),
            'image_path' => 'gallery/' . fake()->slug() . '.jpg',
            'category' => fake()->randomElement($categories),
            'featured' => fake()->boolean(30),
        ];
    }

    /**
     * Indicate that the gallery item is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'featured' => true,
        ]);
    }
}