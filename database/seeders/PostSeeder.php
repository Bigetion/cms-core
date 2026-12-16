<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $authorId = User::query()->where('email', 'admin@corecms.test')->value('id');

        Post::query()->whereIn('slug', [
            'hal-yang-perlu-diperiksa-sebelum-memasang-cctv-di-rumah',
            'memilih-resolusi-kamera-sesuai-kebutuhan-area',
            'checklist-perawatan-cctv-agar-tetap-siap-digunakan',
        ])->update(['status' => 'archived']);

        foreach ([
            [
                'title' => 'Mengenal ragam kemasan Narmada',
                'slug' => 'mengenal-ragam-kemasan-narmada',
                'category' => 'kemasan',
                'tags' => ['narmada', 'galon', 'botol', 'cup'],
                'excerpt' => 'Katalog Narmada mencakup galon, botol dalam beberapa ukuran, dan kemasan cup.',
                'content' => "Pilihan kemasan Narmada mencakup galon 19 liter, botol 1.500 ml, 600 ml, dan 330 ml, serta cup Narmada 220 ml dan Rafa 200 ml.\n\nSetiap bentuk kemasan memiliki ukuran dan isi karton yang berbeda. Rincian ukuran dapat dilihat pada halaman Produk.\n\nInformasi ini merangkum katalog publik Narmada. Ketersediaan produk dapat dikonfirmasi melalui kanal resmi Narmada.",
            ],
            [
                'title' => 'Pilihan ukuran botol Narmada',
                'slug' => 'pilihan-ukuran-botol-narmada',
                'category' => 'produk',
                'tags' => ['narmada', 'botol', 'kemasan'],
                'excerpt' => 'Botol Narmada tersedia dalam ukuran 1.500 ml, 600 ml, dan 330 ml pada katalog publik.',
                'content' => "Katalog publik Narmada menampilkan pilihan botol 1.500 ml, 600 ml, dan 330 ml.\n\nInformasi isi karton yang tercantum adalah 12 botol untuk ukuran 1.500 ml, serta 24 botol untuk ukuran 600 ml dan 330 ml.\n\nRincian produk pada situs dapat berubah. Silakan konfirmasi ketersediaan melalui kanal resmi Narmada.",
            ],
            [
                'title' => 'Mengenal pilihan kemasan cup Narmada',
                'slug' => 'mengenal-pilihan-kemasan-cup-narmada',
                'category' => 'produk',
                'tags' => ['narmada', 'cup', 'kemasan'],
                'excerpt' => 'Pilihan kemasan cup pada katalog Narmada mencakup Narmada Cup 220 ml dan Rafa Cup 200 ml.',
                'content' => "Katalog publik menampilkan Narmada Cup ukuran 220 ml dan Rafa Cup ukuran 200 ml.\n\nIsi per karton yang dicantumkan adalah 48 cup untuk masing-masing pilihan tersebut.\n\nGunakan halaman Produk untuk melihat daftar kemasan, dan konfirmasikan ketersediaan kepada Narmada.",
            ],
        ] as $index => $article) {
            $category = PostCategory::query()->where('slug', $article['category'])->firstOrFail();
            $post = Post::query()->updateOrCreate(
                ['slug' => $article['slug']],
                [
                    'category_id' => $category->id,
                    'created_by' => $authorId,
                    'updated_by' => $authorId,
                    'title' => $article['title'],
                    'excerpt' => $article['excerpt'],
                    'content' => $article['content'],
                    'status' => 'published',
                    'published_at' => now()->subDays(3 - $index),
                    'seo_title' => $article['title'],
                    'seo_description' => $article['excerpt'],
                    'robots_index' => true,
                    'robots_follow' => true,
                ],
            );

            $post->tags()->sync(
                Tag::query()->whereIn('slug', $article['tags'])->pluck('id'),
            );
        }
    }
}
