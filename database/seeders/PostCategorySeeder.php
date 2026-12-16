<?php

namespace Database\Seeders;

use App\Models\PostCategory;
use Illuminate\Database\Seeder;

class PostCategorySeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['name' => 'Produk', 'slug' => 'produk', 'description' => 'Informasi seputar pilihan produk Narmada.'],
            ['name' => 'Kemasan', 'slug' => 'kemasan', 'description' => 'Ragam ukuran dan bentuk kemasan Narmada.'],
            ['name' => 'Informasi', 'slug' => 'informasi', 'description' => 'Berita dan informasi umum Narmada.'],
        ] as $category) {
            PostCategory::query()->updateOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }
    }
}
