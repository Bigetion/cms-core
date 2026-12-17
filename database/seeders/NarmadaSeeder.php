<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class NarmadaSeeder extends Seeder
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
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            ['title' => 'Pertanyaan Umum', 'slug' => 'faq', 'excerpt' => 'Informasi singkat tentang pilihan kemasan Narmada.', 'content' => 'Narmada memiliki pilihan kemasan galon, botol, dan cup. Ukuran serta isi karton dapat dilihat pada halaman Produk.', 'status' => 'published', 'robots_index' => true],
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
            ['name' => 'Narmada Main Menu', 'enabled' => true],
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
            ['label' => 'Kontak Kami', 'url' => '/kontak-kami', 'sort_order' => 7],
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
            ['label' => 'Kantor Pusat PT Narmada', 'url' => '/tentang#kantor-pusat'],
            ['label' => 'Pabrik 1 (Selat)', 'url' => '/tentang#pabrik-1'],
            ['label' => 'Pabrik 2 (Lingsar)', 'url' => '/tentang#pabrik-2'],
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
