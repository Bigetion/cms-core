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

        foreach ([
            [
                'title' => '5 hal yang perlu diperiksa sebelum memasang CCTV di rumah',
                'slug' => 'hal-yang-perlu-diperiksa-sebelum-memasang-cctv-di-rumah',
                'category' => 'panduan',
                'tags' => ['rumah', 'instalasi', 'kamera'],
                'excerpt' => 'Mulai dari titik pemasangan hingga akses pengguna, perencanaan sederhana membantu sistem CCTV bekerja lebih efektif.',
                'content' => "Pemasangan CCTV yang baik dimulai dari memahami area yang perlu dipantau. Tandai pintu masuk, garasi, dan area luar yang paling sering digunakan.\n\nPeriksa kondisi pencahayaan dan jangkauan jaringan di setiap titik. Posisi kamera yang tepat sering kali lebih berguna daripada menambah kamera tanpa perencanaan.\n\nTerakhir, tentukan siapa yang dapat mengakses rekaman dan bagaimana perangkat akan dirawat. Simpan kredensial dengan aman dan tinjau pengaturan akses secara berkala.",
            ],
            [
                'title' => 'Memilih resolusi kamera sesuai kebutuhan area',
                'slug' => 'memilih-resolusi-kamera-sesuai-kebutuhan-area',
                'category' => 'teknologi-cctv',
                'tags' => ['kamera', 'bisnis'],
                'excerpt' => 'Resolusi bukan satu-satunya faktor. Jarak, pencahayaan, sudut pandang, dan ruang penyimpanan juga perlu diperhitungkan.',
                'content' => "Resolusi yang lebih tinggi dapat membantu menangkap detail, tetapi hasil akhirnya tetap dipengaruhi oleh lensa, pencahayaan, dan posisi kamera.\n\nUntuk area yang luas, perhatikan sudut pandang dan jarak objek. Untuk area masuk, tentukan kebutuhan detail seperti mengenali wajah atau membaca plat kendaraan.\n\nSesuaikan juga kapasitas penyimpanan dan koneksi jaringan agar rekaman dapat digunakan sesuai kebutuhan.",
            ],
            [
                'title' => 'Checklist perawatan CCTV agar tetap siap digunakan',
                'slug' => 'checklist-perawatan-cctv-agar-tetap-siap-digunakan',
                'category' => 'keamanan',
                'tags' => ['perawatan', 'rumah', 'bisnis'],
                'excerpt' => 'Pemeriksaan berkala pada lensa, penyimpanan, dan akses membantu menemukan gangguan sebelum rekaman dibutuhkan.',
                'content' => "Bersihkan permukaan lensa dengan bahan yang sesuai dan pastikan tidak ada benda yang menghalangi sudut pandang kamera.\n\nPeriksa sampel rekaman, waktu pada perangkat, status penyimpanan, dan notifikasi gangguan. Pastikan tanggal retensi sesuai kebijakan dan kebutuhan Anda.\n\nUji akun pengguna secara berkala. Hapus akses yang tidak lagi diperlukan dan gunakan kata sandi yang kuat serta berbeda.",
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
