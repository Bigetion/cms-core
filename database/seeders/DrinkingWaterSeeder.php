<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class DrinkingWaterSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Tirta Lembah',
            'website_description' => 'Contoh profil fiktif untuk bisnis air minum dalam kemasan.',
            'contact_email' => 'halo@tirtalembah.example',
            'contact_phone' => '+62 21 5550 1842',
            'address' => 'Kota Surya, Indonesia',
            'office_hours' => 'Senin - Jumat, 08.00 - 17.00',
            'whatsapp_number' => '+622155501842',
            'homepage_slug' => 'home',
            'brand_primary' => '#075985',
            'brand_accent' => '#EA580C',
            'company_name' => 'Tirta Lembah - Merek Contoh',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            [
                'title' => 'Pertanyaan Umum',
                'slug' => 'faq',
                'excerpt' => 'Jawaban contoh untuk pertanyaan umum tentang produk dan pemesanan.',
                'content' => 'Halaman ini merupakan contoh konten untuk merek fiktif Tirta Lembah. Sesuaikan informasi ukuran, isi karton, harga, ketersediaan, dan proses pemesanan sebelum dipublikasikan.',
            ],
            [
                'title' => 'Standar Kualitas',
                'slug' => 'kualitas',
                'excerpt' => 'Contoh struktur informasi mengenai proses, pemeriksaan, dan dokumentasi kualitas.',
                'content' => 'Informasi kualitas pada sample ini bersifat ilustratif. Gunakan hasil pengujian, sertifikat, dan prosedur resmi sebelum memublikasikan klaim kualitas.',
            ],
            [
                'title' => 'Distribusi dan Pengiriman',
                'slug' => 'distribusi',
                'excerpt' => 'Contoh struktur kanal distribusi rumah tangga, acara, dan mitra.',
                'content' => 'Halaman ini menjelaskan pola distribusi contoh. Sesuaikan wilayah layanan, jadwal, biaya pengiriman, dan mitra dengan informasi operasional nyata.',
            ],
            [
                'title' => 'Cara Memesan',
                'slug' => 'cara-pesan',
                'excerpt' => 'Langkah contoh untuk menentukan kemasan, jumlah, dan kontak pemesanan.',
                'content' => 'Pilih kemasan dan ukuran, konfirmasi ketersediaan, tentukan jumlah, lalu hubungi kanal resmi. Informasi ini bersifat contoh dan perlu disesuaikan dengan proses bisnis nyata.',
            ],
        ] as $page) {
            Page::query()->firstOrCreate(
                ['slug' => $page['slug']],
                [
                    ...$page,
                    'template' => 'default',
                    'status' => 'published',
                    'published_at' => now(),
                    'sections' => [],
                    'robots_index' => true,
                    'robots_follow' => true,
                ],
            );
        }

        $headerMenu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Navigasi Tirta Lembah', 'enabled' => true],
        );

        $aboutMenuItem = MenuItem::query()->firstOrCreate(
            ['menu_id' => $headerMenu->id, 'label' => 'Tentang'],
            [
                'link_type' => 'custom',
                'url' => '/tentang',
                'open_in_new_tab' => false,
                'enabled' => true,
                'sort_order' => 2,
            ],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Produk', 'url' => '/produk', 'sort_order' => 3],
            ['label' => 'Kualitas', 'url' => '/kualitas', 'sort_order' => 4],
            ['label' => 'Distribusi', 'url' => '/distribusi', 'sort_order' => 5],
            ['label' => 'Berita', 'url' => '/blog', 'sort_order' => 6],
            ['label' => 'Galeri', 'url' => '/galeri', 'sort_order' => 7],
            ['label' => 'FAQ', 'url' => '/faq', 'sort_order' => 8],
            ['label' => 'Kontak', 'url' => '/kontak-kami', 'sort_order' => 9],
        ] as $item) {
            MenuItem::query()->firstOrCreate(
                ['menu_id' => $headerMenu->id, 'label' => $item['label']],
                [
                    'link_type' => 'custom',
                    'url' => $item['url'],
                    'open_in_new_tab' => false,
                    'enabled' => true,
                    'sort_order' => $item['sort_order'],
                ],
            );
        }

        foreach ([
            ['label' => 'Sumber Air', 'url' => '/tentang#sumber-air'],
            ['label' => 'Proses Pengolahan', 'url' => '/tentang#proses-pengolahan'],
        ] as $sortOrder => $item) {
            MenuItem::query()->firstOrCreate(
                ['menu_id' => $headerMenu->id, 'label' => $item['label']],
                [
                    'parent_id' => $aboutMenuItem->id,
                    'link_type' => 'custom',
                    'url' => $item['url'],
                    'open_in_new_tab' => false,
                    'enabled' => true,
                    'sort_order' => $sortOrder + 1,
                ],
            );
        }
    }
}
