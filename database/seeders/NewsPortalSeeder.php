<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use App\Models\Tag;
use Illuminate\Database\Seeder;

class NewsPortalSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Kabar Rantau',
            'website_description' => 'Portal berita lokal fiktif dengan liputan komunitas, ekonomi, kota, lingkungan, dan nasional.',
            'company_name' => 'Kabar Rantau',
            'contact_email' => 'redaksi@kabarrantau.example',
            'contact_phone' => '+62 21 5550 2010',
            'address' => 'Jakarta, Indonesia',
            'office_hours' => 'Senin - Jumat, 09.00 - 18.00',
            'homepage_slug' => 'home',
            'brand_primary' => '#A52626',
            'brand_accent' => '#234B80',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            [
                'title' => 'Tentang Redaksi',
                'slug' => 'tentang-redaksi',
                'excerpt' => 'Cara redaksi Kabar Rantau menyusun cerita dan memeriksa informasi.',
                'content' => 'Kabar Rantau adalah identitas portal berita fiktif untuk contoh CoreCMS. Seluruh nama, tempat, tokoh, dan berita pada sample ini adalah ilustrasi. Gunakan pedoman redaksi dan sumber resmi sebelum memublikasikan konten nyata.',
            ],
            [
                'title' => 'Pedoman Redaksi',
                'slug' => 'pedoman-redaksi',
                'excerpt' => 'Prinsip akurasi, konfirmasi, koreksi, dan transparansi.',
                'content' => 'Contoh pedoman redaksi mencakup pemeriksaan sumber, klarifikasi pihak terkait, pembeda fakta dan opini, serta mekanisme koreksi. Sesuaikan dengan kebijakan organisasi nyata.',
            ],
            [
                'title' => 'Disclaimer Konten',
                'slug' => 'disclaimer-konten',
                'excerpt' => 'Penjelasan bahwa semua cerita pada sample ini bersifat fiktif.',
                'content' => 'Konten pada branch ini disediakan sebagai demonstrasi teknis. Nama tempat, organisasi, tokoh, dan peristiwa adalah rekaan dan tidak boleh diperlakukan sebagai laporan kejadian nyata.',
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
            ['name' => 'Navigasi Kabar Rantau', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Berita', 'url' => '/berita', 'sort_order' => 2],
            ['label' => 'Daerah', 'url' => '/rubrik/daerah', 'sort_order' => 3],
            ['label' => 'Ekonomi', 'url' => '/rubrik/ekonomi', 'sort_order' => 4],
            ['label' => 'Kota', 'url' => '/rubrik/kota', 'sort_order' => 5],
            ['label' => 'Lingkungan', 'url' => '/rubrik/lingkungan', 'sort_order' => 6],
            ['label' => 'Tentang', 'url' => '/tentang-redaksi', 'sort_order' => 7],
            ['label' => 'Kontak', 'url' => '/kontak', 'sort_order' => 8],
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

        if (! config('cms.modules.posts')) {
            return;
        }

        $categories = [];

        foreach ([
            ['name' => 'Daerah', 'slug' => 'daerah', 'description' => 'Cerita komunitas dan wilayah.'],
            ['name' => 'Ekonomi', 'slug' => 'ekonomi', 'description' => 'Usaha, pasar, dan ekonomi lokal.'],
            ['name' => 'Kota', 'slug' => 'kota', 'description' => 'Ruang publik, transportasi, dan layanan kota.'],
            ['name' => 'Lingkungan', 'slug' => 'lingkungan', 'description' => 'Alam, iklim, dan praktik berkelanjutan.'],
            ['name' => 'Nasional', 'slug' => 'nasional', 'description' => 'Kebijakan dan isu lintas daerah.'],
        ] as $category) {
            $categories[$category['slug']] = PostCategory::query()->firstOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }

        $tags = [];

        foreach ([
            ['name' => 'Komunitas', 'slug' => 'komunitas'],
            ['name' => 'UMKM', 'slug' => 'umkm'],
            ['name' => 'Transportasi', 'slug' => 'transportasi'],
            ['name' => 'Iklim', 'slug' => 'iklim'],
            ['name' => 'Pendidikan', 'slug' => 'pendidikan'],
            ['name' => 'Kebijakan', 'slug' => 'kebijakan'],
            ['name' => 'Warga', 'slug' => 'warga'],
            ['name' => 'Inovasi', 'slug' => 'inovasi'],
        ] as $tag) {
            $tags[$tag['slug']] = Tag::query()->firstOrCreate(['slug' => $tag['slug']], $tag);
        }

        foreach ([
            [
                'title' => 'Ruang baca tumbuh di bantaran Sungai Lestari',
                'slug' => 'ruang-baca-di-bantaran-sungai',
                'category' => 'daerah',
                'tags' => ['komunitas', 'pendidikan', 'warga'],
                'excerpt' => 'Warga Kampung Cendana mengubah ruang kosong menjadi tempat belajar bersama.',
                'content' => "Kampung Cendana memulai sebuah ruang baca warga di tepi Sungai Lestari. Tempat ini dibangun sebagai ruang pertemuan, belajar, dan berbagi buku.\n\nCerita dan lokasi pada artikel ini sepenuhnya fiktif untuk keperluan contoh portal berita.",
            ],
            [
                'title' => 'Pasar Pesisir mencoba kemasan guna ulang',
                'slug' => 'pasar-pesisir-kemasan-guna-ulang',
                'category' => 'lingkungan',
                'tags' => ['iklim', 'umkm', 'inovasi'],
                'excerpt' => 'Pedagang menguji sistem wadah pinjam-kembali untuk beberapa jenis belanja.',
                'content' => "Pedagang di Pasar Pesisir mulai mencoba wadah guna ulang untuk beberapa jenis belanja. Pengunjung dapat membawa wadah sendiri atau meminjam wadah dari kios peserta.\n\nNama pasar dan kegiatan ini fiktif; materi ini hanya contoh isi untuk website berita.",
            ],
            [
                'title' => 'Petani lereng menyusun kalender irigasi bersama',
                'slug' => 'petani-lereng-kalender-irigasi',
                'category' => 'daerah',
                'tags' => ['komunitas', 'warga', 'iklim'],
                'excerpt' => 'Kelompok tani rekaan berbagi jadwal pemakaian air dan rencana tanam.',
                'content' => "Kelompok tani di Desa Wana Asri menyusun jadwal pemakaian air secara bergiliran. Pertemuan rutin membantu anggota melihat kebutuhan lahan dan rencana tanam bersama.\n\nDesa, kelompok, dan kegiatan dalam artikel ini adalah rekaan.",
            ],
            [
                'title' => 'Jalur sepeda menghubungkan sekolah dan taman kota',
                'slug' => 'jalur-sepeda-sekolah-taman-kota',
                'category' => 'kota',
                'tags' => ['transportasi', 'pendidikan', 'warga'],
                'excerpt' => 'Rute uji coba dirancang untuk perjalanan jarak dekat dan aman.',
                'content' => "Pemerintah Kota Arunika dalam cerita contoh ini membuka jalur sepeda uji coba yang menghubungkan kawasan sekolah dan taman kota.\n\nKota serta program pada artikel ini tidak merujuk pada peristiwa nyata.",
            ],
            [
                'title' => 'Koperasi muda membuka kelas pembukuan untuk usaha mikro',
                'slug' => 'koperasi-muda-kelas-pembukuan',
                'category' => 'ekonomi',
                'tags' => ['umkm', 'komunitas', 'inovasi'],
                'excerpt' => 'Kelas singkat memperkenalkan pencatatan sederhana untuk pelaku usaha.',
                'content' => "Koperasi Rintis dalam contoh ini menyelenggarakan kelas dasar pembukuan untuk pemilik usaha mikro. Materi membahas pemisahan uang usaha, catatan transaksi, dan evaluasi bulanan.\n\nNama organisasi serta program ini sepenuhnya fiktif.",
            ],
            [
                'title' => 'Warga teluk memetakan habitat lamun',
                'slug' => 'warga-teluk-memetakan-habitat-lamun',
                'category' => 'lingkungan',
                'tags' => ['iklim', 'warga', 'inovasi'],
                'excerpt' => 'Pemetaan partisipatif membantu kelompok mengenali area pesisir.',
                'content' => "Kelompok Bahari Purnama mengajak relawan mencatat kondisi padang lamun di Teluk Purnama. Data contoh tersebut akan dipakai untuk bahan diskusi tentang wisata yang lebih bertanggung jawab.\n\nTempat dan kegiatan ini fiktif dan bukan laporan kejadian nyata.",
            ],
            [
                'title' => 'Terminal baru menguji layanan informasi perjalanan',
                'slug' => 'terminal-baru-layanan-informasi-perjalanan',
                'category' => 'kota',
                'tags' => ['transportasi', 'inovasi', 'warga'],
                'excerpt' => 'Panel informasi dan jalur akses diuji bersama pengguna.',
                'content' => "Terminal Kota Arunika mencoba panel informasi perjalanan yang lebih sederhana. Pengujian dilakukan untuk melihat apakah pengguna dapat menemukan jalur dan waktu keberangkatan tanpa bantuan petugas.\n\nInformasi ini adalah contoh fiktif.",
            ],
            [
                'title' => 'Pedagang digital menata ulang strategi pasar',
                'slug' => 'pedagang-digital-menata-strategi-pasar',
                'category' => 'ekonomi',
                'tags' => ['umkm', 'inovasi', 'komunitas'],
                'excerpt' => 'Pelaku usaha mikro membagi waktu antara toko fisik dan kanal digital.',
                'content' => "Kelompok pedagang digital di Kota Puspa menyusun jadwal promosi, stok, dan layanan pelanggan. Tujuannya adalah mengurangi beban operasional tanpa mengabaikan pelanggan lama.\n\nNama kota dan kelompok ini fiktif.",
            ],
            [
                'title' => 'Siswa menyusun peta risiko banjir sederhana',
                'slug' => 'siswa-peta-risiko-banjir',
                'category' => 'nasional',
                'tags' => ['pendidikan', 'iklim', 'warga'],
                'excerpt' => 'Kegiatan belajar menghubungkan peta, observasi, dan kesiapsiagaan.',
                'content' => "Siswa di beberapa sekolah contoh membuat peta risiko banjir berdasarkan observasi lingkungan dan pembelajaran kelas. Hasilnya dipakai untuk diskusi kesiapsiagaan.\n\nKegiatan ini fiktif dan bukan laporan kejadian nyata.",
            ],
            [
                'title' => 'Forum warga membahas tata ruang kawasan lereng',
                'slug' => 'forum-warga-tata-ruang-lereng',
                'category' => 'nasional',
                'tags' => ['kebijakan', 'warga', 'komunitas'],
                'excerpt' => 'Forum rekaan mengumpulkan masukan tentang tata ruang dan akses publik.',
                'content' => "Forum warga membahas kebutuhan jalan, ruang terbuka, dan perlindungan kawasan lereng. Pertemuan mengutamakan pemetaan masalah sebelum menentukan prioritas.\n\nSemua tempat dan pihak dalam cerita ini fiktif.",
            ],
            [
                'title' => 'Desa uji coba pengelolaan sampah berbasis kios',
                'slug' => 'desa-uji-coba-pengelolaan-sampah',
                'category' => 'lingkungan',
                'tags' => ['iklim', 'warga', 'inovasi'],
                'excerpt' => 'Sistem contoh menghubungkan pemilahan, pencatatan, dan pengambilan.',
                'content' => "Desa Wana Asri dalam contoh ini menguji sistem pengelolaan sampah berbasis kios. Warga mencatat jenis sampah dan jadwal pengambilan melalui papan informasi.\n\nDesa dan sistem ini adalah ilustrasi.",
            ],
            [
                'title' => 'Pusat data desa mulai membuka laporan perkembangan',
                'slug' => 'pusat-data-desa-laporan-perkembangan',
                'category' => 'daerah',
                'tags' => ['kebijakan', 'warga', 'komunitas'],
                'excerpt' => 'Laporan sederhana membantu warga memahami progres program.',
                'content' => "Pusat data desa rekaan mulai membuka ringkasan laporan perkembangan program. Informasi disusun dengan tanggal pembaruan dan sumber data yang dapat diperiksa.\n\nContoh ini menunjukkan pola publikasi, bukan data resmi.",
            ],
        ] as $index => $story) {
            $post = Post::query()->firstOrCreate(
                ['slug' => $story['slug']],
                [
                    'category_id' => $categories[$story['category']]->id,
                    'title' => $story['title'],
                    'excerpt' => $story['excerpt'],
                    'content' => $story['content'],
                    'status' => 'published',
                    'published_at' => now()->subDays($index),
                    'comments_enabled' => false,
                ],
            );

            if ($post->wasRecentlyCreated) {
                $post->tags()->sync(collect($story['tags'])->map(fn (string $slug): int => $tags[$slug]->id));
            }
        }
    }
}
