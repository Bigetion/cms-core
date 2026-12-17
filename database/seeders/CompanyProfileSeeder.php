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
            'website_description' => 'Profil perusahaan fiktif untuk solusi energi, efisiensi, dan keberlanjutan.',
            'company_name' => 'PT Lentera Energi Nusantara',
            'contact_email' => 'halo@lentera-energi.example',
            'contact_phone' => '+62 21 5550 1800',
            'address' => 'Jl. Energi Hijau No. 12, Jakarta, Indonesia',
            'office_hours' => 'Senin - Jumat, 08.30 - 17.30',
            'whatsapp_number' => '+622155501800',
            'homepage_slug' => 'home',
            'brand_primary' => '#173B73',
            'brand_accent' => '#138A65',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            [
                'title' => 'Tentang Lentera Energi',
                'slug' => 'tentang',
                'excerpt' => 'Kami merancang solusi energi yang relevan, terukur, dan dapat dijalankan.',
                'content' => 'Lentera Energi Nusantara adalah perusahaan fiktif untuk contoh company profile CoreCMS. Tim kami membantu organisasi memahami kebutuhan energi, menyusun rancangan sistem, dan mendampingi implementasi secara bertahap.',
            ],
            [
                'title' => 'Cara Kami Bekerja',
                'slug' => 'cara-kerja',
                'excerpt' => 'Proses yang jelas dari asesmen hingga serah terima.',
                'content' => 'Setiap proyek dimulai dari pemahaman kebutuhan, asesmen lokasi, rancangan, persetujuan, implementasi, dan evaluasi. Contoh proses ini dapat disesuaikan dengan tata kelola dan kebutuhan organisasi.',
            ],
            [
                'title' => 'Keberlanjutan',
                'slug' => 'keberlanjutan',
                'excerpt' => 'Pendekatan yang menyeimbangkan kebutuhan operasional dan dampak jangka panjang.',
                'content' => 'Keberlanjutan mencakup efisiensi energi, pemilihan teknologi yang tepat, dan pengelolaan operasi. Seluruh nilai dan pernyataan pada sample ini bersifat ilustratif.',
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
            ['name' => 'Navigasi Lentera Energi', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Tentang', 'url' => '/tentang', 'sort_order' => 2],
            ['label' => 'Layanan', 'url' => '/layanan', 'sort_order' => 3],
            ['label' => 'Proyek', 'url' => '/proyek', 'sort_order' => 4],
            ['label' => 'Tim', 'url' => '/tim', 'sort_order' => 5],
            ['label' => 'Testimoni', 'url' => '/testimoni', 'sort_order' => 6],
            ['label' => 'Kontak', 'url' => '/kontak', 'sort_order' => 7],
            ['label' => 'Wawasan', 'url' => '/blog', 'sort_order' => 8],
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
                'title' => 'Audit dan Pemetaan Energi',
                'slug' => 'audit-pemetaan-energi',
                'subtitle' => 'Mulai dari kebutuhan nyata',
                'excerpt' => 'Pemetaan penggunaan, biaya, dan peluang efisiensi berdasarkan kondisi operasional.',
                'body' => 'Tahap asesmen mencakup wawancara kebutuhan, pengumpulan data penggunaan, pemeriksaan lokasi, dan ringkasan peluang. Hasilnya menjadi dasar rekomendasi yang dapat diprioritaskan.',
                'action_label' => 'Diskusikan asesmen',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Rancangan Sistem Surya',
                'slug' => 'rancangan-sistem-surya',
                'subtitle' => 'Desain untuk lokasi Anda',
                'excerpt' => 'Kajian kapasitas, tata letak, integrasi, dan kebutuhan teknis.',
                'body' => 'Rancangan disusun berdasarkan profil kebutuhan, lokasi, ruang tersedia, serta target operasional. Setiap pilihan teknologi dijelaskan bersama manfaat, batasan, dan kebutuhan pemeliharaan.',
                'action_label' => 'Minta rancangan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Efisiensi Gedung',
                'slug' => 'efisiensi-gedung',
                'subtitle' => 'Kurangi pemborosan operasional',
                'excerpt' => 'Pemetaan konsumsi dan rekomendasi perbaikan untuk gedung atau fasilitas.',
                'body' => 'Layanan mencakup identifikasi beban utama, pengaturan operasional, serta pilihan perbaikan yang dapat diprioritaskan berdasarkan dampak dan kesiapan organisasi.',
                'action_label' => 'Pelajari opsi',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Manajemen Proyek',
                'slug' => 'manajemen-proyek',
                'subtitle' => 'Koordinasi yang terukur',
                'excerpt' => 'Perencanaan, koordinasi mitra, pelaporan, dan kontrol tahap implementasi.',
                'body' => 'Tim proyek menyusun jadwal, daftar keluaran, tanggung jawab, serta mekanisme pelaporan. Fokus utama adalah mengurangi risiko dan menjaga keputusan tetap transparan.',
                'action_label' => 'Bicarakan proyek',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Pemantauan dan Evaluasi',
                'slug' => 'pemantauan-evaluasi',
                'subtitle' => 'Data untuk keputusan lanjutan',
                'excerpt' => 'Pemantauan kinerja, evaluasi hasil, dan rekomendasi perbaikan.',
                'body' => 'Pemantauan mengubah data operasional menjadi informasi yang dapat ditindaklanjuti. Laporan disusun sesuai kebutuhan manajemen dan tujuan proyek.',
                'action_label' => 'Tanyakan pemantauan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Pendampingan Keberlanjutan',
                'slug' => 'pendampingan-keberlanjutan',
                'subtitle' => 'Dari implementasi ke operasi',
                'excerpt' => 'Pendampingan tim internal, dokumentasi, dan rencana perawatan.',
                'body' => 'Pendampingan mencakup transfer pengetahuan, prosedur operasi, pencatatan, dan evaluasi berkala agar hasil proyek dapat dipertahankan.',
                'action_label' => 'Rencanakan pendampingan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Fasilitas Manufaktur Bandung',
                'slug' => 'fasilitas-manufaktur-bandung',
                'subtitle' => 'Manufaktur | Jawa Barat',
                'excerpt' => 'Studi kasus ilustratif untuk peningkatan efisiensi energi fasilitas produksi.',
                'body' => 'Proyek contoh mencakup asesmen beban, desain solusi, perencanaan implementasi, dan evaluasi hasil. Detail teknis dan angka harus diganti dengan data nyata.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Kampus Hijau Yogyakarta',
                'slug' => 'kampus-hijau-yogyakarta',
                'subtitle' => 'Pendidikan | DIY',
                'excerpt' => 'Studi kasus ilustratif untuk integrasi energi dan efisiensi gedung.',
                'body' => 'Proyek contoh menggabungkan pemetaan kebutuhan, desain sistem, dan rencana operasional untuk lingkungan pendidikan.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Hub Logistik Surabaya',
                'slug' => 'hub-logistik-surabaya',
                'subtitle' => 'Logistik | Jawa Timur',
                'excerpt' => 'Studi kasus ilustratif untuk efisiensi fasilitas logistik berkapasitas tinggi.',
                'body' => 'Proyek contoh memperlihatkan pendekatan bertahap untuk mengidentifikasi beban, memperbaiki pengaturan, dan memantau kinerja.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Perkantoran Semarang',
                'slug' => 'perkantoran-semarang',
                'subtitle' => 'Komersial | Jawa Tengah',
                'excerpt' => 'Studi kasus ilustratif untuk pengelolaan energi gedung perkantoran.',
                'body' => 'Proyek contoh menitikberatkan pada pemantauan konsumsi, pengaturan operasional, dan kebutuhan pemeliharaan.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Hotel Berkelanjutan Bali',
                'slug' => 'hotel-berkelanjutan-bali',
                'subtitle' => 'Hospitality | Bali',
                'excerpt' => 'Studi kasus ilustratif untuk kebutuhan operasi hotel dan tata kelola energi.',
                'body' => 'Proyek contoh memperlihatkan cara menyusun rencana teknologi dan operasional yang sesuai dengan kebutuhan tamu serta aktivitas hotel.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'gallery',
                'title' => 'Komunitas Perumahan Bogor',
                'slug' => 'komunitas-perumahan-bogor',
                'subtitle' => 'Komunitas | Jawa Barat',
                'excerpt' => 'Studi kasus ilustratif untuk kebutuhan energi bersama dan edukasi warga.',
                'body' => 'Proyek contoh mengutamakan keterlibatan warga, rencana operasional sederhana, dan mekanisme pemantauan yang mudah dipahami.',
                'action_label' => 'Bicarakan proyek serupa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'team_member',
                'title' => 'Ardi Pranoto',
                'slug' => 'ardi-pranoto',
                'subtitle' => 'Direktur Strategi',
                'excerpt' => 'Menghubungkan tujuan organisasi dengan arah teknologi dan investasi.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 1,
            ],
            [
                'type' => 'team_member',
                'title' => 'Maya Salsabila',
                'slug' => 'maya-salsabila',
                'subtitle' => 'Kepala Teknik',
                'excerpt' => 'Memimpin kajian teknis, standar desain, dan kualitas solusi.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 2,
            ],
            [
                'type' => 'team_member',
                'title' => 'Dewi Kartika',
                'slug' => 'dewi-kartika',
                'subtitle' => 'Manajer Proyek',
                'excerpt' => 'Mengkoordinasikan jadwal, mitra, keluaran, dan pelaporan.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 3,
            ],
            [
                'type' => 'team_member',
                'title' => 'Rafli Nugraha',
                'slug' => 'rafli-nugraha',
                'subtitle' => 'Analis Energi',
                'excerpt' => 'Mengolah data penggunaan dan menyusun rekomendasi efisiensi.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 4,
            ],
            [
                'type' => 'team_member',
                'title' => 'Nisa Hartanti',
                'slug' => 'nisa-hartanti',
                'subtitle' => 'Manajer Hubungan Klien',
                'excerpt' => 'Menjaga komunikasi kebutuhan, keputusan, dan ekspektasi.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 5,
            ],
            [
                'type' => 'team_member',
                'title' => 'Bagas Wijaya',
                'slug' => 'bagas-wijaya',
                'subtitle' => 'Spesialis Operasi',
                'excerpt' => 'Mendukung pemantauan, dokumentasi, dan serah terima.',
                'body' => 'Profil fiktif untuk contoh tim perusahaan.',
                'sort_order' => 6,
            ],
            [
                'type' => 'testimonial',
                'title' => 'Tim Operasional Citra Makmur',
                'slug' => 'tim-operasional-citra-makmur',
                'subtitle' => 'Fasilitas manufaktur',
                'excerpt' => 'Pendekatan asesmen membantu kami memahami prioritas dan menghindari keputusan yang terlalu cepat.',
                'body' => 'Testimoni fiktif untuk contoh company profile.',
                'rating' => 5,
            ],
            [
                'type' => 'testimonial',
                'title' => 'Direktur Akademi Pelita',
                'slug' => 'direktur-akademi-pelita',
                'subtitle' => 'Institusi pendidikan',
                'excerpt' => 'Rencana disampaikan dengan bahasa yang mudah dipahami dan tetap mengutamakan kebutuhan operasional.',
                'body' => 'Testimoni fiktif untuk contoh company profile.',
                'rating' => 5,
            ],
            [
                'type' => 'testimonial',
                'title' => 'Manajer Hub Logistik Nusantara',
                'slug' => 'manajer-hub-logistik-nusantara',
                'subtitle' => 'Logistik',
                'excerpt' => 'Dokumentasi tahap dan pelaporan membuat koordinasi mitra lebih terarah.',
                'body' => 'Testimoni fiktif untuk contoh company profile.',
                'rating' => 5,
            ],
            [
                'type' => 'testimonial',
                'title' => 'Pemilik Hotel Arunika',
                'slug' => 'pemilik-hotel-arunika',
                'subtitle' => 'Hospitality',
                'excerpt' => 'Tim membantu kami menilai kebutuhan, biaya, dan tahapan implementasi secara realistis.',
                'body' => 'Testimoni fiktif untuk contoh company profile.',
                'rating' => 5,
            ],
        ] as $index => $content) {
            SiteContent::query()->firstOrCreate(
                ['type' => $content['type'], 'slug' => $content['slug']],
                [
                    ...$content,
                    'sort_order' => $content['sort_order'] ?? $index + 1,
                    'status' => 'published',
                    'published_at' => now()->subDays($index),
                ],
            );
        }
    }
}
