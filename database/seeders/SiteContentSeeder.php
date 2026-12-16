<?php

namespace Database\Seeders;

use App\Models\SiteContent;
use Illuminate\Database\Seeder;

class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            [
                'type' => 'service',
                'slug' => 'instalasi-cctv',
                'title' => 'Instalasi CCTV',
                'subtitle' => 'Survey, pemasangan, dan konfigurasi',
                'excerpt' => 'Rancang sistem pengawasan yang sesuai dengan tata ruang rumah, kantor, toko, atau fasilitas pendidikan.',
                'body' => 'Tim membantu meninjau titik kamera, kebutuhan penyimpanan, dan jaringan sebelum pemasangan. Paket dan konfigurasi dapat disesuaikan dengan kebutuhan lokasi.',
                'action_label' => 'Konsultasi kebutuhan',
                'action_url' => '/kontak',
                'event_at' => null,
                'rating' => null,
                'sort_order' => 1,
            ],
            [
                'type' => 'service',
                'slug' => 'perawatan-sistem',
                'title' => 'Perawatan Sistem',
                'subtitle' => 'Pemeriksaan berkala dan dukungan teknis',
                'excerpt' => 'Jaga kamera, perekam, penyimpanan, dan akses jarak jauh agar tetap bekerja dengan baik.',
                'body' => 'Pemeriksaan berkala mencakup kondisi perangkat, koneksi jaringan, penyimpanan rekaman, dan konfigurasi aplikasi.',
                'action_label' => 'Hubungi tim',
                'action_url' => '/kontak',
                'event_at' => null,
                'rating' => null,
                'sort_order' => 2,
            ],
            [
                'type' => 'team_member',
                'slug' => 'budi-santoso',
                'title' => 'Budi Santoso',
                'subtitle' => 'Teknisi instalasi',
                'excerpt' => 'Membantu perencanaan titik kamera dan konfigurasi perangkat di lokasi.',
                'body' => 'Profil contoh untuk menunjukkan cara mengelola staf, guru, dan anggota tim melalui satu modul konten.',
                'action_label' => null,
                'action_url' => null,
                'event_at' => null,
                'rating' => null,
                'sort_order' => 1,
            ],
            [
                'type' => 'team_member',
                'slug' => 'siti-rahmawati',
                'title' => 'Siti Rahmawati',
                'subtitle' => 'Konsultan kebutuhan',
                'excerpt' => 'Membantu pelanggan memahami pilihan paket dan fitur sesuai kebutuhan.',
                'body' => 'Profil demo ini dapat diganti dengan informasi staf, guru, tenaga administrasi, atau anggota organisasi.',
                'action_label' => null,
                'action_url' => null,
                'event_at' => null,
                'rating' => null,
                'sort_order' => 2,
            ],
            [
                'type' => 'testimonial',
                'slug' => 'rina-pratama',
                'title' => 'Rina Pratama',
                'subtitle' => 'Pemilik usaha kecil',
                'excerpt' => 'Proses konsultasi membantu kami memahami titik kamera yang benar-benar penting.',
                'body' => null,
                'action_label' => null,
                'action_url' => null,
                'event_at' => null,
                'rating' => 5,
                'sort_order' => 1,
            ],
            [
                'type' => 'testimonial',
                'slug' => 'andi-wibowo',
                'title' => 'Andi Wibowo',
                'subtitle' => 'Pengelola fasilitas',
                'excerpt' => 'Pengaturan akses mobile dan penyimpanan dijelaskan dengan jelas.',
                'body' => null,
                'action_label' => null,
                'action_url' => null,
                'event_at' => null,
                'rating' => 5,
                'sort_order' => 2,
            ],
            [
                'type' => 'announcement',
                'slug' => 'konsultasi-keamanan',
                'title' => 'Sesi konsultasi keamanan',
                'subtitle' => 'Jadwalkan peninjauan kebutuhan lokasi',
                'excerpt' => 'Diskusikan kebutuhan pengawasan dan opsi penempatan kamera untuk rumah atau tempat usaha.',
                'body' => 'Hubungi tim untuk menentukan waktu konsultasi yang sesuai. Agenda ini merupakan konten contoh dan dapat diganti sesuai jadwal organisasi.',
                'action_label' => null,
                'action_url' => null,
                'event_at' => now()->addDays(14),
                'rating' => null,
                'sort_order' => 1,
            ],
        ] as $content) {
            $siteContent = SiteContent::withTrashed()->updateOrCreate(
                ['type' => $content['type'], 'slug' => $content['slug']],
                [
                    ...$content,
                    'status' => 'published',
                    'published_at' => now()->subDay(),
                ],
            );

            if ($siteContent->trashed()) {
                $siteContent->restore();
            }
        }
    }
}
