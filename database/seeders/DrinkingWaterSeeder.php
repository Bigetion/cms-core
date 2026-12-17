<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class DrinkingWaterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([
            'website_name' => 'Tirta Lembah',
            'website_description' => 'Contoh profil fiktif untuk bisnis air minum dalam kemasan.',
            'contact_email' => 'halo@tirtalembah.example',
            'contact_phone' => '+62 21 5550 1842',
            'address' => 'Kota Surya, Indonesia',
            'whatsapp_number' => '',
            'homepage_slug' => 'home',
            'brand_primary' => '#075985',
            'brand_accent' => '#EA580C',
            'company_name' => 'Tirta Lembah - Merek Contoh',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            ['title' => 'Pertanyaan Umum', 'slug' => 'faq', 'excerpt' => 'Contoh jawaban untuk pertanyaan umum tentang produk dan pemesanan.', 'content' => 'Halaman ini merupakan contoh konten untuk merek fiktif Tirta Lembah. Sesuaikan informasi ukuran, isi karton, harga, ketersediaan, dan proses pemesanan sebelum dipublikasikan.', 'status' => 'published', 'robots_index' => true],
        ] as $page) {
            Page::query()->firstOrCreate(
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
            ['label' => 'Berita', 'url' => '/blog', 'sort_order' => 4],
            ['label' => 'Galeri', 'url' => '/galeri', 'sort_order' => 5],
            ['label' => 'FAQ', 'url' => '/faq', 'sort_order' => 6],
            ['label' => 'Kontak', 'url' => '/kontak-kami', 'sort_order' => 7],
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
