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
            Setting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }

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

        if (config('cms.modules.posts')) {
            $this->call(NewsSeeder::class);
        }
    }
}
