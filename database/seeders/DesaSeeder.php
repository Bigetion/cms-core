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
            'website_description' => 'Portal informasi, pelayanan, dan potensi Desa Wana Asri.',
            'company_name' => 'Pemerintah Desa Wana Asri',
            'contact_email' => 'layanan@wanaasri.example',
            'contact_phone' => '+62 270 555 0100',
            'address' => 'Jl. Balai Desa No. 1, Wana Asri, Indonesia',
            'office_hours' => 'Senin - Jumat, 08.00 - 15.00',
            'whatsapp_number' => '+622705550100',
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
                'excerpt' => 'Sejarah, wilayah, tata kelola, dan arah pembangunan desa.',
                'content' => 'Desa Wana Asri adalah desa fiktif yang digunakan sebagai contoh implementasi portal desa profesional. Informasi ini perlu diganti dengan data resmi dan diverifikasi sebelum dipublikasikan.',
            ],
            [
                'title' => 'Potensi Desa',
                'slug' => 'potensi-desa',
                'excerpt' => 'Potensi pertanian, wisata, UMKM, dan energi desa.',
                'content' => 'Potensi desa disusun sebagai contoh untuk memperlihatkan cara mengelompokkan aset dan peluang lokal. Setiap kategori dapat dilengkapi dengan data, foto, dan dokumentasi resmi.',
            ],
            [
                'title' => 'Informasi Publik',
                'slug' => 'data-publik',
                'excerpt' => 'Dokumen, laporan, dan informasi yang dapat diakses masyarakat.',
                'content' => 'Halaman ini merupakan contoh struktur informasi publik. Publikasikan hanya dokumen yang telah disetujui dan sertakan tanggal pembaruan.',
            ],
            [
                'title' => 'Anggaran Desa',
                'slug' => 'anggaran-desa',
                'excerpt' => 'Ringkasan contoh anggaran dan prioritas penggunaan dana desa.',
                'content' => 'Contoh halaman anggaran. Ganti seluruh angka dan dokumen dengan data resmi yang telah disahkan.',
            ],
            [
                'title' => 'Laporan Tahunan',
                'slug' => 'laporan-tahunan',
                'excerpt' => 'Contoh struktur laporan capaian dan pembangunan desa.',
                'content' => 'Contoh laporan tahunan. Cantumkan periode, sumber data, penanggung jawab, serta tautan dokumen resmi.',
            ],
            [
                'title' => 'Regulasi Desa',
                'slug' => 'regulasi-desa',
                'excerpt' => 'Kumpulan contoh peraturan dan keputusan desa.',
                'content' => 'Contoh halaman regulasi. Sesuaikan judul, nomor, tanggal, status, dan tautan dokumen sesuai produk hukum desa.',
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
            ['label' => 'Pemerintahan', 'url' => '/pemerintahan', 'sort_order' => 3],
            ['label' => 'Potensi Desa', 'url' => '/potensi-desa', 'sort_order' => 4],
            ['label' => 'Layanan', 'url' => '/layanan', 'sort_order' => 5],
            ['label' => 'Pengumuman', 'url' => '/pengumuman', 'sort_order' => 6],
            ['label' => 'Data Publik', 'url' => '/data-publik', 'sort_order' => 7],
            ['label' => 'Galeri', 'url' => '/galeri', 'sort_order' => 8],
            ['label' => 'Kontak', 'url' => '/kontak', 'sort_order' => 9],
            ['label' => 'Berita', 'url' => '/blog', 'sort_order' => 10],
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
                'title' => 'Surat Keterangan Domisili',
                'slug' => 'surat-keterangan-domisili',
                'subtitle' => 'Administrasi kependudukan',
                'excerpt' => 'Persyaratan, alur, dan estimasi pelayanan untuk surat keterangan domisili.',
                'body' => 'Siapkan KTP, kartu keluarga, dan bukti tempat tinggal. Petugas akan memeriksa kelengkapan dokumen sebelum meneruskan proses. Konten ini adalah contoh dan harus disesuaikan dengan prosedur resmi desa.',
                'action_label' => 'Tanya persyaratan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Pengantar Administrasi',
                'slug' => 'pengantar-administrasi',
                'subtitle' => 'Layanan umum',
                'excerpt' => 'Panduan pengantar untuk kebutuhan administrasi tingkat desa dan kecamatan.',
                'body' => 'Jelaskan tujuan pengantar, siapkan identitas pemohon, dan konfirmasi jenis dokumen yang dibutuhkan. Petugas desa dapat membantu menjelaskan tahapan berikutnya.',
                'action_label' => 'Hubungi kantor desa',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Pendaftaran Program Sosial',
                'slug' => 'pendaftaran-program-sosial',
                'subtitle' => 'Kesejahteraan warga',
                'excerpt' => 'Informasi awal untuk mendaftar program sosial yang tersedia.',
                'body' => 'Persyaratan program dapat berubah. Pastikan pemohon memahami kriteria, dokumen, dan jadwal verifikasi sebelum mengirim berkas.',
                'action_label' => 'Cek informasi',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Permohonan Pemanfaatan Aset',
                'slug' => 'pemanfaatan-aset-desa',
                'subtitle' => 'Aset dan fasilitas',
                'excerpt' => 'Panduan permohonan pemanfaatan ruang atau aset milik desa.',
                'body' => 'Tuliskan tujuan penggunaan, jadwal, jumlah peserta, dan kebutuhan fasilitas. Permohonan akan diproses sesuai tata kelola aset desa.',
                'action_label' => 'Ajukan pertanyaan',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Aspirasi dan Pengaduan',
                'slug' => 'aspirasi-pengaduan',
                'subtitle' => 'Partisipasi warga',
                'excerpt' => 'Sampaikan aspirasi, laporan, atau masukan melalui kanal resmi.',
                'body' => 'Cantumkan lokasi, waktu kejadian, serta bukti yang relevan. Jangan memasukkan data sensitif yang tidak diperlukan.',
                'action_label' => 'Sampaikan aspirasi',
                'action_url' => '/kontak',
            ],
            [
                'type' => 'service',
                'title' => 'Pelayanan Keliling',
                'slug' => 'pelayanan-keliling',
                'subtitle' => 'Layanan terjadwal',
                'excerpt' => 'Jadwal pelayanan di dusun untuk warga yang membutuhkan akses lebih dekat.',
                'body' => 'Pelayanan keliling dilaksanakan sesuai jadwal dan ketersediaan petugas. Periksa pengumuman terbaru untuk lokasi dan waktu.',
                'action_label' => 'Lihat jadwal',
                'action_url' => '/pengumuman',
            ],
            [
                'type' => 'announcement',
                'title' => 'Musyawarah Rencana Pembangunan Dusun',
                'slug' => 'musyawarah-rencana-pembangunan-dusun',
                'subtitle' => 'Agenda desa',
                'excerpt' => 'Undangan musyawarah untuk membahas prioritas pembangunan dusun.',
                'body' => 'Musyawarah dilaksanakan untuk menerima masukan warga mengenai prioritas pembangunan. Contoh jadwal dan lokasi ini harus diganti dengan informasi resmi.',
                'event_at' => now()->addDays(12),
            ],
            [
                'type' => 'announcement',
                'title' => 'Jadwal Pelayanan Keliling',
                'slug' => 'jadwal-pelayanan-keliling',
                'subtitle' => 'Informasi pelayanan',
                'excerpt' => 'Jadwal contoh pelayanan administrasi di tiga dusun.',
                'body' => 'Periksa jadwal, jenis layanan, dan dokumen yang perlu dibawa sebelum berangkat. Jadwal ini bersifat ilustratif.',
                'event_at' => now()->addDays(5),
            ],
            [
                'type' => 'announcement',
                'title' => 'Kerja Bakti Lingkungan',
                'slug' => 'kerja-bakti-lingkungan',
                'subtitle' => 'Kegiatan warga',
                'excerpt' => 'Gotong royong kebersihan jalan dan area fasilitas umum.',
                'body' => 'Warga diminta membawa alat kebersihan pribadi dan mengikuti arahan koordinator lingkungan.',
                'event_at' => now()->addDays(19),
            ],
            [
                'type' => 'announcement',
                'title' => 'Batas Akhir Pendaftaran Program',
                'slug' => 'batas-akhir-program-sosial',
                'subtitle' => 'Kesejahteraan',
                'excerpt' => 'Pengingat batas akhir pendaftaran program sosial contoh.',
                'body' => 'Pastikan berkas lengkap dan sudah diverifikasi. Informasi ini hanya contoh dan tidak menggantikan pengumuman resmi.',
                'event_at' => now()->addDays(8),
            ],
            [
                'type' => 'announcement',
                'title' => 'Pelatihan Pemetaan Potensi UMKM',
                'slug' => 'pelatihan-pemetaan-potensi-umkm',
                'subtitle' => 'Ekonomi lokal',
                'excerpt' => 'Pelatihan singkat untuk mengidentifikasi potensi usaha warga.',
                'body' => 'Pelatihan mencakup pemetaan produk, kebutuhan pasar, dan pengelompokan usaha. Jadwal dan narasumber harus dikonfirmasi.',
                'event_at' => now()->addDays(16),
            ],
            [
                'type' => 'announcement',
                'title' => 'Pembukaan Pos Pelayanan Sementara',
                'slug' => 'pos-pelayanan-sementara',
                'subtitle' => 'Layanan',
                'excerpt' => 'Contoh pengumuman pembukaan pos pelayanan sementara.',
                'body' => 'Pos pelayanan dibuka pada waktu tertentu untuk membantu warga yang sulit menjangkau kantor desa.',
                'event_at' => now()->addDays(3),
            ],
            [
                'type' => 'team_member',
                'title' => 'Siti Rahma',
                'slug' => 'siti-rahma',
                'subtitle' => 'Kepala Desa',
                'excerpt' => 'Mengkoordinasikan tata kelola, pembangunan, dan pelayanan warga.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 1,
            ],
            [
                'type' => 'team_member',
                'title' => 'Rudi Haryanto',
                'slug' => 'rudi-haryanto',
                'subtitle' => 'Sekretaris Desa',
                'excerpt' => 'Mendukung administrasi, dokumentasi, dan koordinasi program.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 2,
            ],
            [
                'type' => 'team_member',
                'title' => 'Nadia Putri',
                'slug' => 'nadia-putri',
                'subtitle' => 'Kaur Keuangan',
                'excerpt' => 'Mengelola pencatatan dan pelaporan keuangan desa.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 3,
            ],
            [
                'type' => 'team_member',
                'title' => 'Bambang Saputra',
                'slug' => 'bambang-saputra',
                'subtitle' => 'Kaur Pembangunan',
                'excerpt' => 'Mengkoordinasikan rencana dan pelaksanaan pembangunan.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 4,
            ],
            [
                'type' => 'team_member',
                'title' => 'Ratna Lestari',
                'slug' => 'ratna-lestari',
                'subtitle' => 'Kaur Kesejahteraan',
                'excerpt' => 'Menghubungkan program sosial dan kebutuhan warga.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 5,
            ],
            [
                'type' => 'team_member',
                'title' => 'Dimas Wirawan',
                'slug' => 'dimas-wirawan',
                'subtitle' => 'Kaur Umum',
                'excerpt' => 'Mendukung layanan umum dan tata usaha desa.',
                'body' => 'Profil fiktif untuk contoh struktur pemerintahan desa.',
                'sort_order' => 6,
            ],
            [
                'type' => 'gallery',
                'title' => 'Balai Desa',
                'slug' => 'balai-desa',
                'subtitle' => 'Fasilitas umum',
                'excerpt' => 'Contoh dokumentasi fasilitas pelayanan desa.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 1,
            ],
            [
                'type' => 'gallery',
                'title' => 'Area Pertanian',
                'slug' => 'area-pertanian',
                'subtitle' => 'Potensi lokal',
                'excerpt' => 'Contoh dokumentasi potensi pertanian desa.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 2,
            ],
            [
                'type' => 'gallery',
                'title' => 'Jalur Wisata',
                'slug' => 'jalur-wisata',
                'subtitle' => 'Potensi wisata',
                'excerpt' => 'Contoh dokumentasi jalur dan kegiatan wisata.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 3,
            ],
            [
                'type' => 'gallery',
                'title' => 'Kegiatan Warga',
                'slug' => 'kegiatan-warga',
                'subtitle' => 'Komunitas',
                'excerpt' => 'Contoh dokumentasi kegiatan gotong royong.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 4,
            ],
            [
                'type' => 'gallery',
                'title' => 'Pasar UMKM',
                'slug' => 'pasar-umkm',
                'subtitle' => 'Ekonomi lokal',
                'excerpt' => 'Contoh dokumentasi produk dan pasar UMKM.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 5,
            ],
            [
                'type' => 'gallery',
                'title' => 'Pelayanan Keliling',
                'slug' => 'pelayanan-keliling',
                'subtitle' => 'Layanan',
                'excerpt' => 'Contoh dokumentasi pelayanan di dusun.',
                'body' => 'Gunakan foto asli dan izin yang sesuai untuk mengganti contoh ini.',
                'sort_order' => 6,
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
