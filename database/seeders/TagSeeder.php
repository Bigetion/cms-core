<?php

namespace Database\Seeders;

use App\Models\Tag;
use Illuminate\Database\Seeder;

class TagSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Narmada', 'slug' => 'narmada'],
            ['name' => 'Galon', 'slug' => 'galon'],
            ['name' => 'Botol', 'slug' => 'botol'],
            ['name' => 'Cup', 'slug' => 'cup'],
            ['name' => 'Kemasan', 'slug' => 'kemasan'],
        ] as $tag) {
            Tag::query()->updateOrCreate(['slug' => $tag['slug']], $tag);
        }
    }
}
