<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use App\Models\SiteContent;
use Illuminate\Database\Seeder;

class CompanyProfileSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Lentera Energi Nusantara',
            'website_description' => 'Contoh profil perusahaan solusi energi surya untuk bisnis dan institusi.',
            'company_name' => 'Lentera Energi Nusantara',
            'contact_email' => 'halo@lentera-energi.example',
            'contact_phone' => '+62 21 5550 1800',
            'address' => 'Jakarta, Indonesia',
            'homepage_slug' => 'home',
            'brand_primary' => '#173B73',
            'brand_accent' => '#138A65',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        Page::query()->firstOrCreate(
            ['slug' => 'tentang'],
            [
                'title' => 'Tentang Lentera Energi',
                'excerpt' => 'Kami merancang solusi energi surya yang sesuai dengan kebutuhan operasional setiap organisasi.',
                'content' => 'Lentera Energi Nusantara adalah perusahaan fiktif untuk contoh website company profile CoreCMS. Tim kami membantu organisasi memahami kebutuhan energi, menyusun rancangan sistem, dan merencanakan implementasi secara bertahap.',
                'template' => 'default',
                'status' => 'published',
                'published_at' => now(),
                'sections' => [],
                'robots_index' => true,
                'robots_follow' => true,
            ],
        );

        foreach ([
            [
                'title' => 'Studi dan audit energi',
                'slug' => 'audit-energi',
                'subtitle' => 'Mulai dari kebutuhan nyata',
                'excerpt' => 'Pemetaan pola pemakaian dan peluang penghematan sebagai dasar keputusan.',
                'body' => 'Layanan contoh untuk memperlihatkan bagaimana perusahaan dapat menjelaskan tahapan konsultasi, keluaran pekerjaan, dan ruang lingkup layanan.',
            ],
            [
                'title' => 'Rancangan sistem surya',
                'slug' => 'rancangan-sistem-surya',
                'subtitle' => 'Desain untuk lokasi Anda',
                'excerpt' => 'Kajian awal kapasitas, tata letak, dan kebutuhan teknis bersama tim Anda.',
                'body' => 'Setiap rancangan dimulai dari kondisi lokasi dan prioritas pelanggan. Detail kapasitas, biaya, serta jadwal ditentukan setelah asesmen dan persetujuan.',
            ],
            [
                'title' => 'Pendampingan implementasi',
                'slug' => 'pendampingan-implementasi',
                'subtitle' => 'Dari rencana menuju operasi',
                'excerpt' => 'Koordinasi pelaksanaan, pemeriksaan, dan serah terima sistem.',
                'body' => 'Contoh layanan pendampingan yang dapat disesuaikan dengan tata kelola, mitra, dan jadwal proyek masing-masing organisasi.',
            ],
        ] as $index => $service) {
            SiteContent::query()->firstOrCreate(
                ['type' => 'service', 'slug' => $service['slug']],
                [
                    ...$service,
                    'sort_order' => $index + 1,
                    'status' => 'published',
                    'published_at' => now(),
                ],
            );
        }

        $menu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Navigasi Lentera Energi', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Tentang', 'url' => '/tentang', 'sort_order' => 2],
            ['label' => 'Layanan', 'url' => '/layanan', 'sort_order' => 3],
            ['label' => 'Proyek', 'url' => '/#proyek', 'sort_order' => 4],
            ['label' => 'Kontak', 'url' => '/kontak', 'sort_order' => 5],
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
    }
}
