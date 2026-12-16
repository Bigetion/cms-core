<?php

namespace Database\Factories;

use App\Models\Menu;
use App\Models\MenuItem;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MenuItem>
 */
class MenuItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'menu_id' => Menu::factory(),
            'parent_id' => null,
            'label' => fake()->words(2, true),
            'link_type' => 'custom',
            'page_id' => null,
            'url' => fake()->url(),
            'open_in_new_tab' => false,
            'enabled' => true,
            'sort_order' => fake()->numberBetween(1, 100),
        ];
    }
}
