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
            'website_name' => 'Air Minum Narmada',
            'website_description' => 'Kenali pilihan produk air minum Narmada dalam kemasan galon, botol, dan cup.',
            'contact_email' => '',
            'contact_phone' => '',
            'address' => '',
            'whatsapp_number' => '',
            'homepage_slug' => 'home',
            'brand_primary' => '#0B4A91',
            'brand_accent' => '#F47A32',
            'brand_logo_url' => 'https://narmada.co.id/logo.png',
            'company_name' => 'PT Narmada',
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
            ['title' => 'Tentang Narmada', 'slug' => 'tentang', 'excerpt' => 'Kenali Narmada dan pilihan produk air minumnya.', 'content' => 'Informasi publik Narmada mengenalkan air minum dari sumber pegunungan serta menyebut proses filtrasi dan pengujian laboratorium.', 'status' => 'published', 'robots_index' => true],
            ['title' => 'Informasi Produk Narmada', 'slug' => 'layanan', 'excerpt' => 'Pilihan produk Narmada dalam berbagai ukuran kemasan.', 'content' => 'Katalog Narmada mencakup kemasan galon 19 liter, botol 1.500 ml, 600 ml, dan 330 ml, serta cup Narmada 220 ml dan Rafa 200 ml.', 'status' => 'draft', 'robots_index' => false],
            ['title' => 'Kontak Narmada', 'slug' => 'kontak', 'excerpt' => 'Sampaikan pertanyaan mengenai produk Narmada.', 'content' => 'Gunakan formulir kontak untuk mengirim pertanyaan mengenai produk dan kemasan Narmada.', 'status' => 'draft', 'robots_index' => false],
            ['title' => 'Pertanyaan Umum', 'slug' => 'faq', 'excerpt' => 'Informasi singkat tentang pilihan kemasan Narmada.', 'content' => 'Narmada memiliki pilihan kemasan galon, botol, dan cup. Ukuran serta isi karton dapat dilihat pada halaman Produk.', 'status' => 'published', 'robots_index' => true],
        ] as $page) {
            Page::query()->updateOrCreate(
                ['slug' => $page['slug']],
                [
                    ...$page,
                    'template' => 'default',
                    'status' => $page['status'],
                    'published_at' => $page['status'] === 'published' ? now() : null,
                    'sections' => [],
                    'robots_index' => $page['robots_index'],
                    'robots_follow' => true,
                ],
            );
        }

        $headerMenu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Narmada Main Menu', 'enabled' => true],
        );

        MenuItem::query()->where('menu_id', $headerMenu->id)->delete();

        $aboutMenuItem = null;
        foreach ([
            ['label' => 'Beranda', 'url' => '/'],
            ['label' => 'Tentang', 'url' => '/tentang'],
            ['label' => 'Produk', 'url' => '/produk'],
            ['label' => 'Berita', 'url' => '/berita'],
            ['label' => 'Galeri', 'url' => '/galeri'],
            ['label' => 'Kontak Kami', 'url' => '/kontak-kami'],
        ] as $sortOrder => $item) {
            $menuItem = MenuItem::query()->create(
                [
                    'menu_id' => $headerMenu->id,
                    'link_type' => 'custom',
                    'label' => $item['label'],
                    'url' => $item['url'],
                    'open_in_new_tab' => false,
                    'enabled' => true,
                    'sort_order' => $sortOrder + 1,
                ],
            );

            if ($item['label'] === 'Tentang') {
                $aboutMenuItem = $menuItem;
            }
        }

        foreach ([
            ['label' => 'Kantor Pusat PT Narmada', 'url' => '/tentang#kantor-pusat'],
            ['label' => 'Pabrik 1 (Selat)', 'url' => '/tentang#pabrik-1'],
            ['label' => 'Pabrik 2 (Lingsar)', 'url' => '/tentang#pabrik-2'],
        ] as $sortOrder => $item) {
            MenuItem::query()->create([
                'menu_id' => $headerMenu->id,
                'parent_id' => $aboutMenuItem?->id,
                'link_type' => 'custom',
                'label' => $item['label'],
                'url' => $item['url'],
                'open_in_new_tab' => false,
                'enabled' => true,
                'sort_order' => $sortOrder + 1,
            ]);
        }
    }
}
