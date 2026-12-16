<?php

namespace Database\Seeders;

use App\Models\PostCategory;
use Illuminate\Database\Seeder;

class PostCategorySeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Panduan', 'slug' => 'panduan', 'description' => 'Panduan praktis memilih dan menggunakan sistem keamanan.'],
            ['name' => 'Keamanan', 'slug' => 'keamanan', 'description' => 'Wawasan untuk menjaga rumah dan area usaha.'],
            ['name' => 'Teknologi CCTV', 'slug' => 'teknologi-cctv', 'description' => 'Penjelasan fitur, perangkat, dan teknologi kamera.'],
        ] as $category) {
            PostCategory::query()->updateOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }
    }
}
