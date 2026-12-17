<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Setting;
use App\Models\SiteContent;
use Illuminate\Database\Seeder;

class DesaSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Desa Wana Asri',
            'website_description' => 'Contoh portal informasi dan pelayanan untuk desa fiktif Wana Asri.',
            'company_name' => 'Pemerintah Desa Wana Asri',
            'contact_email' => 'layanan@wanaasri.example',
            'contact_phone' => '+62 270 555 0100',
            'address' => 'Jl. Balai Desa No. 1, Wana Asri, Indonesia',
            'homepage_slug' => 'home',
            'brand_primary' => '#14532D',
            'brand_accent' => '#B45309',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            [
                'title' => 'Profil Desa Wana Asri',
                'slug' => 'profil-desa',
                'excerpt' => 'Kenali sejarah, wilayah, dan potensi desa melalui contoh profil yang dapat disesuaikan.',
                'content' => 'Desa Wana Asri adalah desa fiktif untuk contoh website CoreCMS. Ganti informasi ini dengan sejarah desa, batas wilayah, potensi lokal, dan sumber data yang telah diverifikasi oleh pemerintah desa.',
            ],
            [
                'title' => 'Informasi Publik',
                'slug' => 'data-publik',
                'excerpt' => 'Ruang untuk dokumen, laporan, dan informasi yang perlu diketahui masyarakat.',
                'content' => 'Halaman ini merupakan contoh struktur informasi publik. Cantumkan hanya dokumen yang telah disetujui untuk dipublikasikan, sertakan tanggal pembaruan, dan pastikan setiap angka merujuk pada sumber resmi.',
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

        $menu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Navigasi Desa Wana Asri', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Profil Desa', 'url' => '/profil-desa', 'sort_order' => 2],
            ['label' => 'Layanan', 'url' => '/layanan', 'sort_order' => 3],
            ['label' => 'Pengumuman', 'url' => '/pengumuman', 'sort_order' => 4],
            ['label' => 'Informasi Publik', 'url' => '/data-publik', 'sort_order' => 5],
            ['label' => 'Kontak', 'url' => '/kontak', 'sort_order' => 6],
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

        if (! config('cms.modules.site_content')) {
            return;
        }

        foreach ([
            [
                'type' => 'service',
                'title' => 'Surat keterangan',
                'slug' => 'surat-keterangan',
                'subtitle' => 'Informasi persyaratan dan alur',
                'excerpt' => 'Lihat persyaratan dokumen dan jam pelayanan sebelum datang ke kantor desa.',
                'body' => 'Konten layanan contoh. Sesuaikan jenis surat, persyaratan, jam layanan, biaya resmi jika ada, dan estimasi proses berdasarkan ketentuan desa.',
                'action_label' => 'Tanya persyaratan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Administrasi kependudukan',
                'slug' => 'administrasi-kependudukan',
                'subtitle' => 'Panduan layanan administrasi',
                'excerpt' => 'Panduan contoh untuk membantu warga mengetahui langkah awal mengurus administrasi.',
                'body' => 'Informasi dan alur layanan harus diperiksa oleh petugas desa. Gunakan halaman ini untuk menjelaskan dokumen yang diperlukan dan saluran resmi untuk bertanya.',
                'action_label' => 'Hubungi kantor desa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Aspirasi dan pengaduan',
                'slug' => 'aspirasi-pengaduan',
                'subtitle' => 'Sampaikan masukan melalui kanal resmi',
                'excerpt' => 'Gunakan kanal kontak resmi untuk pertanyaan, aspirasi, dan laporan warga.',
                'body' => 'Contoh layanan partisipasi warga. Ganti dengan prosedur pengaduan resmi, petugas yang bertanggung jawab, dan jam respons.',
                'action_label' => 'Sampaikan aspirasi',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'announcement',
                'title' => 'Musyawarah rencana pembangunan dusun',
                'slug' => 'musyawarah-rencana-pembangunan-dusun',
                'subtitle' => 'Agenda contoh',
                'excerpt' => 'Undangan musyawarah fiktif untuk memperlihatkan penyajian agenda desa.',
                'body' => 'Contoh pengumuman fiktif. Ganti waktu, lokasi, agenda, dan narahubung berdasarkan informasi resmi sebelum dipublikasikan.',
                'event_at' => now()->addDays(12),
            ],
            [
                'type' => 'announcement',
                'title' => 'Jadwal pelayanan keliling',
                'slug' => 'jadwal-pelayanan-keliling',
                'subtitle' => 'Informasi pelayanan',
                'excerpt' => 'Contoh pengumuman mengenai pelayanan di wilayah dusun.',
                'body' => 'Jadwal ini fiktif dan hanya digunakan sebagai contoh. Perbarui lokasi, tanggal, jenis pelayanan, dan kontak petugas setelah mendapat persetujuan.',
                'event_at' => now()->addDays(5),
            ],
            [
                'type' => 'announcement',
                'title' => 'Kerja bakti lingkungan bersama warga',
                'slug' => 'kerja-bakti-lingkungan-warga',
                'subtitle' => 'Kegiatan warga',
                'excerpt' => 'Contoh kabar kegiatan gotong royong desa.',
                'body' => 'Pengumuman kegiatan ini bersifat ilustratif. Isi ulang dengan detail kegiatan yang benar dan telah dikonfirmasi.',
                'event_at' => now()->addDays(19),
            ],
        ] as $index => $content) {
            SiteContent::query()->firstOrCreate(
                ['type' => $content['type'], 'slug' => $content['slug']],
                [
                    ...$content,
                    'sort_order' => $index + 1,
                    'status' => 'published',
                    'published_at' => now()->subDays($index),
                ],
            );
        }
    }
}
