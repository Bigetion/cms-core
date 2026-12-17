<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class NewsPortalSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Kabar Rantau',
            'website_description' => 'Contoh portal berita lokal dengan rubrik komunitas, ekonomi, kota, dan lingkungan.',
            'company_name' => 'Kabar Rantau',
            'contact_email' => 'redaksi@kabarrantau.example',
            'contact_phone' => '',
            'address' => 'Indonesia',
            'homepage_slug' => 'home',
            'brand_primary' => '#A52626',
            'brand_accent' => '#234B80',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        $menu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Navigasi Kabar Rantau', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Berita', 'url' => '/berita', 'sort_order' => 2],
            ['label' => 'Daerah', 'url' => '/berita?category=daerah', 'sort_order' => 3],
            ['label' => 'Lingkungan', 'url' => '/berita?category=lingkungan', 'sort_order' => 4],
        ] as $item) {
            MenuItem::query()->firstOrCreate(
                ['menu_id' => $menu->id, 'label' => $item['label']],
                [
                    'link_type' => 'custom',
                    'url' => $item['url'],
                    'enabled' => true,
                    'sort_order' => $item['sort_order'],
                ],
            );
        }

        if (! config('cms.modules.posts')) {
            return;
        }

        $categories = [];

        foreach ([
            ['name' => 'Daerah', 'slug' => 'daerah', 'description' => 'Kabar komunitas dan wilayah dalam contoh portal.'],
            ['name' => 'Ekonomi', 'slug' => 'ekonomi', 'description' => 'Cerita usaha dan kegiatan ekonomi lokal dalam contoh portal.'],
            ['name' => 'Kota', 'slug' => 'kota', 'description' => 'Perubahan ruang publik dan layanan kota dalam contoh portal.'],
            ['name' => 'Lingkungan', 'slug' => 'lingkungan', 'description' => 'Inisiatif warga dan alam dalam contoh portal.'],
        ] as $category) {
            $categories[$category['slug']] = PostCategory::query()->firstOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }

        foreach ([
            [
                'title' => 'Ruang baca tumbuh di bantaran Sungai Lestari',
                'slug' => 'ruang-baca-di-bantaran-sungai',
                'category' => 'daerah',
                'excerpt' => 'Warga di Kampung Cendana mengubah ruang kosong menjadi tempat belajar bersama.',
                'content' => "Kampung Cendana memulai sebuah ruang baca warga di tepi Sungai Lestari. Tempat ini dibangun sebagai ruang pertemuan, belajar, dan berbagi buku.\n\nCerita dan lokasi pada artikel ini sepenuhnya fiktif untuk keperluan contoh portal berita.",
            ],
            [
                'title' => 'Pasar Pesisir mencoba kemasan guna ulang',
                'slug' => 'pasar-pesisir-kemasan-guna-ulang',
                'category' => 'lingkungan',
                'excerpt' => 'Sejumlah pedagang dalam cerita contoh ini menguji sistem wadah pinjam-kembali.',
                'content' => "Pedagang di Pasar Pesisir mulai mencoba wadah guna ulang untuk beberapa jenis belanja. Pengunjung dapat membawa wadah sendiri atau meminjam wadah dari kios peserta.\n\nNama pasar dan kegiatan ini fiktif; materi ini hanya contoh isi untuk website berita.",
            ],
            [
                'title' => 'Petani lereng menyusun kalender irigasi bersama',
                'slug' => 'petani-lereng-kalender-irigasi',
                'category' => 'daerah',
                'excerpt' => 'Kelompok tani rekaan di Desa Wana Asri berbagi jadwal pemakaian air.',
                'content' => "Kelompok tani di Desa Wana Asri menyusun jadwal pemakaian air secara bergiliran. Pertemuan rutin membantu anggota melihat kebutuhan lahan dan rencana tanam bersama.\n\nDesa, kelompok, dan kegiatan dalam artikel ini adalah rekaan.",
            ],
            [
                'title' => 'Jalur sepeda menghubungkan sekolah dan taman kota',
                'slug' => 'jalur-sepeda-sekolah-taman-kota',
                'category' => 'kota',
                'excerpt' => 'Rute uji coba dalam kota fiktif dirancang untuk perjalanan jarak dekat.',
                'content' => "Pemerintah Kota Arunika dalam cerita contoh ini membuka jalur sepeda uji coba yang menghubungkan kawasan sekolah dan taman kota.\n\nKota serta program pada artikel ini tidak merujuk pada peristiwa nyata.",
            ],
            [
                'title' => 'Koperasi muda membuka kelas pembukuan untuk usaha mikro',
                'slug' => 'koperasi-muda-kelas-pembukuan',
                'category' => 'ekonomi',
                'excerpt' => 'Kelas singkat memperkenalkan pencatatan sederhana untuk pelaku usaha.',
                'content' => "Koperasi Rintis dalam contoh ini menyelenggarakan kelas dasar pembukuan untuk pemilik usaha mikro. Materi membahas pemisahan uang usaha, catatan transaksi, dan evaluasi bulanan.\n\nNama organisasi serta program ini sepenuhnya fiktif.",
            ],
            [
                'title' => 'Warga teluk memetakan habitat lamun',
                'slug' => 'warga-teluk-memetakan-habitat-lamun',
                'category' => 'lingkungan',
                'excerpt' => 'Pemetaan partisipatif membantu kelompok rekaan mengenali area pesisir.',
                'content' => "Kelompok Bahari Purnama mengajak relawan mencatat kondisi padang lamun di Teluk Purnama. Data contoh tersebut akan dipakai untuk bahan diskusi tentang wisata yang lebih bertanggung jawab.\n\nTempat dan kegiatan ini fiktif dan bukan laporan kejadian nyata.",
            ],
        ] as $index => $story) {
            Post::query()->firstOrCreate(
                ['slug' => $story['slug']],
                [
                    'category_id' => $categories[$story['category']]->id,
                    'title' => $story['title'],
                    'excerpt' => $story['excerpt'],
                    'content' => $story['content'],
                    'status' => 'published',
                    'published_at' => now()->subDays($index),
                    'comments_enabled' => false,
                ],
            );
        }
    }
}
