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

class BlogProfileSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Jurnal Senja',
            'website_description' => 'Blog personal fiktif tentang kebiasaan, perjalanan, dapur, dan refleksi.',
            'company_name' => 'Jurnal Senja',
            'contact_email' => 'halo@jurnalsenja.example',
            'contact_phone' => '',
            'address' => 'Indonesia',
            'homepage_slug' => 'home',
            'brand_primary' => '#292929',
            'brand_accent' => '#C4553D',
        ] as $key => $value) {
            Setting::query()->firstOrCreate(['key' => $key], ['value' => $value]);
        }

        foreach ([
            [
                'title' => 'Tentang Jurnal Senja',
                'slug' => 'tentang',
                'excerpt' => 'Sebuah ruang menulis tentang perjalanan kecil dan keseharian.',
                'content' => 'Jurnal Senja adalah identitas blog fiktif untuk contoh CoreCMS. Penulis, tokoh, tempat, dan kisah dalam sample ini rekaan. Gunakan halaman ini untuk memperkenalkan suara, tujuan, dan cara menghubungi penulis nyata.',
            ],
            [
                'title' => 'Catatan Editor',
                'slug' => 'catatan-editor',
                'excerpt' => 'Cara tulisan disusun, diperiksa, dan diperbarui.',
                'content' => 'Contoh catatan editor menjelaskan bahwa tulisan pribadi dapat dipublikasikan dengan konteks, tanggal, dan perubahan yang jelas. Sesuaikan dengan kebijakan penulis nyata.',
            ],
            [
                'title' => 'Privasi dan Penggunaan Konten',
                'slug' => 'privasi-konten',
                'excerpt' => 'Informasi tentang penggunaan konten dan komunikasi pengunjung.',
                'content' => 'Contoh halaman privasi. Ganti dengan kebijakan nyata yang sesuai dengan cara situs mengumpulkan, menyimpan, dan menggunakan data.',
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
            ['name' => 'Navigasi Jurnal Senja', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Tulisan', 'url' => '/blog', 'sort_order' => 2],
            ['label' => 'Keseharian', 'url' => '/blog?category=keseharian', 'sort_order' => 3],
            ['label' => 'Dapur', 'url' => '/blog?category=dapur', 'sort_order' => 4],
            ['label' => 'Perjalanan', 'url' => '/blog?category=perjalanan', 'sort_order' => 5],
            ['label' => 'Refleksi', 'url' => '/blog?category=refleksi', 'sort_order' => 6],
            ['label' => 'Tentang', 'url' => '/tentang', 'sort_order' => 7],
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
            ['name' => 'Keseharian', 'slug' => 'keseharian', 'description' => 'Catatan dari hari-hari biasa.'],
            ['name' => 'Dapur', 'slug' => 'dapur', 'description' => 'Rasa, resep sederhana, dan cerita di meja makan.'],
            ['name' => 'Perjalanan', 'slug' => 'perjalanan', 'description' => 'Kisah perjalanan dan pengamatan tempat.'],
            ['name' => 'Refleksi', 'slug' => 'refleksi', 'description' => 'Catatan tentang perubahan, kebiasaan, dan makna.'],
        ] as $category) {
            $categories[$category['slug']] = PostCategory::query()->firstOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }

        $tags = [];

        foreach ([
            ['name' => 'Ritual', 'slug' => 'ritual'],
            ['name' => 'Rumah', 'slug' => 'rumah'],
            ['name' => 'Kopi', 'slug' => 'kopi'],
            ['name' => 'Resep', 'slug' => 'resep'],
            ['name' => 'Jalan Kaki', 'slug' => 'jalan-kaki'],
            ['name' => 'Kota', 'slug' => 'kota'],
            ['name' => 'Refleksi', 'slug' => 'refleksi'],
            ['name' => 'Kreatif', 'slug' => 'kreatif'],
        ] as $tag) {
            $tags[$tag['slug']] = Tag::query()->firstOrCreate(['slug' => $tag['slug']], $tag);
        }

        foreach ([
            [
                'title' => 'Sepiring kopi dan pagi yang diguyur hujan',
                'slug' => 'sepiring-kopi-dan-pagi-hujan',
                'category' => 'keseharian',
                'tags' => ['ritual', 'kopi', 'rumah'],
                'excerpt' => 'Tentang menunda sebentar, membuka jendela, dan membiarkan pagi berjalan pelan.',
                'content' => "Hujan turun sebelum alarm berbunyi. Aku membuat kopi, membuka jendela sedikit, lalu mendengar air jatuh di talang.\n\nPagi itu tidak menghasilkan banyak hal. Namun, ada ruang untuk duduk dan mengingat bahwa hari tidak selalu perlu dimulai dengan tergesa-gesa.\n\nPenulis dan kisah pada sample ini fiktif.",
            ],
            [
                'title' => 'Menata meja kecil untuk pikiran yang penuh',
                'slug' => 'menata-meja-kecil',
                'category' => 'keseharian',
                'tags' => ['rumah', 'kreatif', 'ritual'],
                'excerpt' => 'Meja yang lebih lapang memberi alasan sederhana untuk mulai lagi.',
                'content' => "Di sudut kamar ada meja kecil yang lama tertutup kertas. Aku menyisihkan satu sore untuk mengembalikan tiap benda ke tempatnya.\n\nTidak ada perubahan besar. Hanya permukaan kayu yang kembali terlihat dan secarik daftar yang bisa dibaca.",
            ],
            [
                'title' => 'Jalan kaki singkat yang mengubah suasana',
                'slug' => 'jalan-kaki-singkat',
                'category' => 'perjalanan',
                'tags' => ['jalan-kaki', 'kota', 'refleksi'],
                'excerpt' => 'Satu putaran di sekitar alun-alun kota rekaan memberi perspektif baru.',
                'content' => "Aku berjalan tanpa tujuan khusus di Kota Puspa. Di satu sisi jalan, seseorang menyiram tanaman; di sisi lain, kios kecil baru membuka pintu.\n\nKota dan orang-orang dalam catatan ini rekaan, tetapi kebiasaan berjalan pelan bisa dicoba di lingkungan masing-masing.",
            ],
            [
                'title' => 'Sup hangat dari sayuran yang tersisa',
                'slug' => 'sup-hangat-sayuran-sisa',
                'category' => 'dapur',
                'tags' => ['resep', 'rumah', 'kreatif'],
                'excerpt' => 'Resep bebas yang lahir dari bahan sederhana di lemari pendingin.',
                'content' => "Potongan wortel, kentang, dan daun bawang menjadi sup sederhana untuk makan malam. Tidak ada takaran pasti; cukup sesuaikan dengan bahan yang tersedia dan selera di rumah.\n\nCatatan ini adalah inspirasi memasak fiktif, bukan resep medis atau anjuran diet.",
            ],
            [
                'title' => 'Satu sore di stasiun Kota Awan',
                'slug' => 'sore-di-stasiun-kota-awan',
                'category' => 'perjalanan',
                'tags' => ['kota', 'jalan-kaki', 'refleksi'],
                'excerpt' => 'Catatan rekaan tentang menunggu kereta dan memperhatikan orang berlalu.',
                'content' => "Stasiun Kota Awan terasa lengang pada sore itu. Aku duduk dekat jendela, membaca beberapa halaman, dan melihat cahaya berubah di peron.\n\nKota, stasiun, dan tokoh dalam tulisan ini sepenuhnya fiktif.",
            ],
            [
                'title' => 'Catatan tentang daftar yang tidak selesai',
                'slug' => 'daftar-yang-tidak-selesai',
                'category' => 'refleksi',
                'tags' => ['refleksi', 'ritual', 'kreatif'],
                'excerpt' => 'Beberapa daftar lebih berguna sebagai bukti bahwa kita pernah mencoba.',
                'content' => "Daftar tugas yang tidak selesai sering terasa seperti kegagalan. Namun, beberapa daftar juga menyimpan jejak perhatian dan perubahan arah.\n\nCatatan ini adalah refleksi fiktif tentang cara memandang progres.",
            ],
            [
                'title' => 'Roti panggang untuk pagi yang sibuk',
                'slug' => 'roti-panggang-pagi-sibuk',
                'category' => 'dapur',
                'tags' => ['resep', 'rumah', 'kopi'],
                'excerpt' => 'Sarapan sederhana yang bisa disiapkan tanpa banyak langkah.',
                'content' => "Roti panggang dengan telur dan daun bawang menjadi pilihan pagi yang cepat. Setiap rumah dapat menyesuaikan bahan dan takaran.\n\nResep ini adalah contoh editorial fiktif.",
            ],
            [
                'title' => 'Membaca satu bab di halte bus',
                'slug' => 'membaca-satu-bab-di-halte',
                'category' => 'perjalanan',
                'tags' => ['kota', 'jalan-kaki', 'refleksi'],
                'excerpt' => 'Waktu tunggu yang berubah menjadi ruang membaca singkat.',
                'content' => "Satu bab dibaca di halte bus yang ramai. Bunyi kendaraan tetap ada, tetapi perhatian cukup untuk mengikuti cerita.\n\nTempat dan pengalaman ini adalah ilustrasi.",
            ],
            [
                'title' => 'Menyimpan cerita kecil dalam catatan harian',
                'slug' => 'menyimpan-cerita-kecil',
                'category' => 'refleksi',
                'tags' => ['ritual', 'kreatif', 'refleksi'],
                'excerpt' => 'Catatan harian tidak harus panjang untuk tetap berarti.',
                'content' => "Satu kalimat tentang cuaca, satu kalimat tentang percakapan, dan satu kalimat tentang rasa sudah cukup untuk menyimpan hari.\n\nCatatan ini adalah contoh kebiasaan menulis pribadi.",
            ],
            [
                'title' => 'Mencoba resep dari buku lama',
                'slug' => 'mencoba-resep-buku-lama',
                'category' => 'dapur',
                'tags' => ['resep', 'rumah', 'kreatif'],
                'excerpt' => 'Buku resep tua membuka percakapan tentang rasa dan ingatan.',
                'content' => "Buku resep lama berisi catatan tangan dan takaran yang tidak selalu jelas. Aku mencoba mengikuti langkahnya sambil menyesuaikan bahan yang tersedia.\n\nResep dan pengalaman ini fiktif.",
            ],
            [
                'title' => 'Berjalan tanpa tujuan di lorong kota',
                'slug' => 'berjalan-tanpa-tujuan',
                'category' => 'perjalanan',
                'tags' => ['jalan-kaki', 'kota', 'refleksi'],
                'excerpt' => 'Lorong kecil dan toko lama memberi kesempatan untuk memperlambat langkah.',
                'content' => "Aku melewati lorong kota tanpa rencana. Beberapa toko lama, papan nama, dan suara orang bercakap menjadi bagian dari perjalanan singkat.\n\nNama kota dan tempat ini rekaan.",
            ],
            [
                'title' => 'Merawat kebiasaan menulis setelah lelah',
                'slug' => 'merawat-kebiasaan-menulis',
                'category' => 'refleksi',
                'tags' => ['ritual', 'kreatif', 'refleksi'],
                'excerpt' => 'Menulis sedikit lebih baik daripada menunggu kondisi sempurna.',
                'content' => "Setelah hari yang melelahkan, menulis satu paragraf terasa cukup. Kebiasaan tidak harus besar untuk tetap hidup.\n\nTulisan ini adalah contoh refleksi fiktif.",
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
