<?php

namespace Database\Seeders;

use App\Models\Tag;
use Illuminate\Database\Seeder;

class TagSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Rumah', 'slug' => 'rumah'],
            ['name' => 'Bisnis', 'slug' => 'bisnis'],
            ['name' => 'Instalasi', 'slug' => 'instalasi'],
            ['name' => 'Kamera', 'slug' => 'kamera'],
            ['name' => 'Perawatan', 'slug' => 'perawatan'],
        ] as $tag) {
            Tag::query()->updateOrCreate(['slug' => $tag['slug']], $tag);
        }
    }
}
