<?php

namespace Database\Seeders;

use App\Models\CctvCategory;
use App\Models\CctvPackage;
use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class SentraGuardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([
            'website_name' => 'SentraGuard CCTV & Security',
            'website_description' => 'Solusi CCTV dan keamanan untuk rumah, bisnis, dan ruang kerja.',
            'contact_email' => 'halo@sentralguard.example',
            'contact_phone' => '+62 21 5550 1234',
            'address' => 'Jl. Demonstrasi No. 88, Jakarta',
            'whatsapp_number' => '6281234567890',
            'homepage_slug' => 'home',
            'brand_primary' => '#0369A1',
            'brand_accent' => '#16A34A',
        ] as $key => $value) {
            Setting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }

        $home = CctvCategory::query()->updateOrCreate(
            ['slug' => 'rumah'],
            ['name' => 'Rumah', 'description' => 'Pengawasan sederhana untuk hunian.', 'sort_order' => 1],
        );
        $business = CctvCategory::query()->updateOrCreate(
            ['slug' => 'bisnis'],
            ['name' => 'Bisnis', 'description' => 'Solusi untuk toko, kantor, dan gudang.', 'sort_order' => 2],
        );
        $portable = CctvCategory::query()->updateOrCreate(
            ['slug' => 'kamera-wifi'],
            ['name' => 'Kamera Wi-Fi', 'description' => 'Pengawasan fleksibel tanpa kabel kamera.', 'sort_order' => 3],
        );

        CctvPackage::query()->updateOrCreate(
            ['slug' => 'home-guardian-4'],
            [
                'category_id' => $home->id,
                'name' => 'Home Guardian 4',
                'tagline' => '4 kamera untuk hunian yang lebih tertata',
                'description' => 'Paket CCTV siap pasang untuk rumah atau apartemen dengan kebutuhan pengawasan area utama.',
                'camera_count' => 4,
                'camera_type' => '4MP indoor/outdoor',
                'recorder_type' => 'NVR 4 channel',
                'storage' => 'Hard disk 1 TB',
                'installation_included' => true,
                'remote_view_included' => true,
                'inclusions' => ['4 unit kamera 4MP', 'NVR 4 channel', 'Hard disk 1 TB', 'Kabel dan konektor', 'Setup aplikasi mobile'],
                'base_price' => 4850000,
                'promotional_price' => 4390000,
                'promotion_starts_at' => now()->subDays(2),
                'promotion_ends_at' => now()->addDays(30),
                'price_display_mode' => 'exact',
                'featured' => true,
                'sort_order' => 1,
                'status' => 'published',
                'seo_title' => 'Paket CCTV Home Guardian 4',
                'seo_description' => 'Paket CCTV rumah dengan 4 kamera, NVR, penyimpanan, dan setup mobile.',
            ],
        );

        CctvPackage::query()->updateOrCreate(
            ['slug' => 'business-focus-8'],
            [
                'category_id' => $business->id,
                'name' => 'Business Focus 8',
                'tagline' => 'Area bisnis lebih mudah dipantau',
                'description' => 'Paket 8 kamera untuk toko, kantor, sekolah, atau area operasional kecil.',
                'camera_count' => 8,
                'camera_type' => '4MP indoor/outdoor',
                'recorder_type' => 'NVR 8 channel',
                'storage' => 'Hard disk 2 TB',
                'installation_included' => true,
                'remote_view_included' => true,
                'inclusions' => ['8 unit kamera 4MP', 'NVR 8 channel', 'Hard disk 2 TB', 'Pemasangan jaringan', 'Pelatihan penggunaan'],
                'base_price' => 8950000,
                'promotional_price' => null,
                'price_display_mode' => 'exact',
                'featured' => true,
                'sort_order' => 2,
                'status' => 'published',
                'seo_title' => 'Paket CCTV Business Focus 8',
                'seo_description' => 'Paket 8 kamera untuk toko, kantor, dan area bisnis.',
            ],
        );

        CctvPackage::query()->updateOrCreate(
            ['slug' => 'portable-view-mini'],
            [
                'category_id' => $portable->id,
                'name' => 'Portable View Mini',
                'tagline' => 'Pantau ruang kecil tanpa instalasi permanen',
                'description' => 'Solusi kamera Wi-Fi fleksibel untuk ruang dengan kebutuhan pengawasan sementara atau titik tambahan.',
                'camera_count' => 1,
                'camera_type' => 'Wi-Fi indoor 2K',
                'recorder_type' => 'Cloud/local microSD',
                'storage' => 'MicroSD 128 GB',
                'installation_included' => false,
                'remote_view_included' => true,
                'inclusions' => ['1 unit kamera Wi-Fi 2K', 'MicroSD 128 GB', 'Panduan setup', 'Konsultasi penempatan'],
                'base_price' => null,
                'promotional_price' => null,
                'price_display_mode' => 'quote',
                'featured' => false,
                'sort_order' => 3,
                'status' => 'published',
                'seo_title' => 'Kamera Wi-Fi Portable View Mini',
                'seo_description' => 'Kamera Wi-Fi fleksibel untuk pengawasan ruang kecil.',
            ],
        );

        foreach ([
            ['title' => 'Tentang SentraGuard', 'slug' => 'tentang', 'excerpt' => 'Tentang layanan keamanan demo SentraGuard.', 'content' => 'SentraGuard adalah contoh identitas demo untuk menguji CoreCMS sebagai fondasi website CCTV dan keamanan. Semua data, paket, dan informasi pada situs ini bersifat fiktif.'],
            ['title' => 'Layanan Instalasi', 'slug' => 'layanan', 'excerpt' => 'Instalasi, konfigurasi, dan konsultasi CCTV.', 'content' => 'SentraGuard demo mencakup pemasangan kamera, konfigurasi NVR, pengaturan remote viewing, pencabangan jaringan, dan konsultasi penempatan CCTV.'],
            ['title' => 'Hubungi Kami', 'slug' => 'kontak', 'excerpt' => 'Mulai konsultasi kebutuhan CCTV Anda.', 'content' => 'Gunakan WhatsApp untuk konsultasi paket, kebutuhan kamera, atau penawaran instalasi.'],
            ['title' => 'Pertanyaan Umum', 'slug' => 'faq', 'excerpt' => 'Jawaban singkat seputar paket dan instalasi CCTV.', 'content' => 'Apakah dapat request kamera tambahan? Paket dapat disesuaikan berdasarkan jumlah titik, kondisi area, jaringan, dan kebutuhan penyimpanan.'],
        ] as $page) {
            Page::query()->updateOrCreate(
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
            ['name' => 'Header Navigation', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'link_type' => 'custom', 'url' => '/'],
            ['label' => 'Paket CCTV', 'link_type' => 'custom', 'url' => '/paket-cctv'],
            ['label' => 'Layanan', 'link_type' => 'page', 'page_slug' => 'layanan'],
            ['label' => 'Artikel', 'link_type' => 'custom', 'url' => '/blog'],
            ['label' => 'Tentang', 'link_type' => 'page', 'page_slug' => 'tentang'],
            ['label' => 'Kontak', 'link_type' => 'page', 'page_slug' => 'kontak'],
        ] as $sortOrder => $item) {
            MenuItem::query()->firstOrCreate(
                ['menu_id' => $headerMenu->id, 'label' => $item['label']],
                [
                    'link_type' => $item['link_type'],
                    'page_id' => isset($item['page_slug'])
                        ? Page::query()->where('slug', $item['page_slug'])->value('id')
                        : null,
                    'url' => $item['url'] ?? null,
                    'open_in_new_tab' => false,
                    'enabled' => true,
                    'sort_order' => $sortOrder + 1,
                ],
            );
        }

        $aboutMenuItem = $headerMenu->items()->where('label', 'Tentang')->firstOrFail();

        foreach ([
            ['label' => 'Tim dan Guru', 'url' => '/tim'],
            ['label' => 'Testimoni', 'url' => '/testimoni'],
            ['label' => 'Pengumuman', 'url' => '/pengumuman'],
            ['label' => 'Galeri', 'url' => '/galeri'],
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
