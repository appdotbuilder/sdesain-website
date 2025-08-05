<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Order>
 */
class OrderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $productTypes = ['food_labels', 'bottle_labels', 'packaging_labels', 'custom'];
        $materials = ['standard', 'premium'];
        $finishes = ['glossy', 'matte', 'transparent'];
        $sizes = ['3x3cm', '5x5cm', '7x7cm', '10x10cm', 'A5', 'A4', 'A3'];
        $statuses = ['pending', 'processing', 'completed', 'cancelled'];

        return [
            'customer_name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'product_type' => fake()->randomElement($productTypes),
            'size' => fake()->randomElement($sizes),
            'material' => fake()->randomElement($materials),
            'finish' => fake()->randomElement($finishes),
            'quantity' => fake()->numberBetween(1, 1000),
            'design_file' => fake()->optional()->filePath(),
            'notes' => fake()->optional()->paragraph(),
            'status' => fake()->randomElement($statuses),
        ];
    }
}