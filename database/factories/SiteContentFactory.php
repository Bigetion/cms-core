<?php

namespace Database\Factories;

use App\Models\SiteContent;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiteContent>
 */
class SiteContentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'type' => 'service',
            'title' => fake()->sentence(4),
            'slug' => fake()->unique()->slug(),
            'subtitle' => fake()->jobTitle(),
            'excerpt' => fake()->sentence(),
            'body' => fake()->paragraphs(3, true),
            'featured_media_id' => null,
            'action_label' => null,
            'action_url' => null,
            'event_at' => null,
            'rating' => null,
            'sort_order' => fake()->numberBetween(0, 100),
            'status' => 'draft',
            'published_at' => null,
            'created_by' => null,
            'updated_by' => null,
        ];
    }

    public function published(): static
    {
        return $this->state(fn (): array => [
            'status' => 'published',
            'published_at' => now()->subMinute(),
        ]);
    }
}
