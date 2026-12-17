<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class BlogProfileSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            'website_name' => 'Jurnal Senja',
            'website_description' => 'Blog personal fiktif tentang kebiasaan, perjalanan, dan hal-hal kecil sehari-hari.',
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

        Page::query()->firstOrCreate(
            ['slug' => 'tentang'],
            [
                'title' => 'Tentang Jurnal Senja',
                'excerpt' => 'Sebuah ruang menulis tentang perjalanan kecil dan keseharian.',
                'content' => 'Jurnal Senja adalah identitas blog fiktif yang dibuat sebagai contoh website berbasis CoreCMS. Penulis, tokoh, dan kisah dalam sample ini rekaan; seluruh tulisan dapat diganti melalui modul Posts.',
                'template' => 'default',
                'status' => 'published',
                'published_at' => now(),
                'sections' => [],
                'robots_index' => true,
                'robots_follow' => true,
            ],
        );

        $menu = Menu::query()->firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Navigasi Jurnal Senja', 'enabled' => true],
        );

        foreach ([
            ['label' => 'Beranda', 'url' => '/', 'sort_order' => 1],
            ['label' => 'Tulisan', 'url' => '/blog', 'sort_order' => 2],
            ['label' => 'Tentang', 'url' => '/tentang', 'sort_order' => 3],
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
            ['name' => 'Perjalanan', 'slug' => 'perjalanan', 'description' => 'Kisah perjalanan dari tempat-tempat rekaan.'],
        ] as $category) {
            $categories[$category['slug']] = PostCategory::query()->firstOrCreate(
                ['slug' => $category['slug']],
                $category,
            );
        }

        foreach ([
            [
                'title' => 'Sepiring kopi dan pagi yang diguyur hujan',
                'slug' => 'sepiring-kopi-dan-pagi-hujan',
                'category' => 'keseharian',
                'excerpt' => 'Tentang menunda sebentar, membuka jendela, dan membiarkan pagi berjalan pelan.',
                'content' => "Hujan turun sebelum alarm berbunyi. Aku membuat kopi, membuka jendela sedikit, lalu mendengar air jatuh di talang.\n\nPagi itu tidak menghasilkan banyak hal. Namun, ada ruang untuk duduk dan mengingat bahwa hari tidak selalu perlu dimulai dengan tergesa-gesa.\n\nPenulis dan kisah pada sample ini fiktif.",
            ],
            [
                'title' => 'Menata meja kecil untuk pikiran yang penuh',
                'slug' => 'menata-meja-kecil',
                'category' => 'keseharian',
                'excerpt' => 'Meja yang lebih lapang ternyata memberi alasan sederhana untuk mulai lagi.',
                'content' => "Di sudut kamar ada meja kecil yang lama tertutup kertas. Aku menyisihkan satu sore untuk mengembalikan tiap benda ke tempatnya.\n\nTidak ada perubahan besar. Hanya permukaan kayu yang kembali terlihat dan secarik daftar yang bisa dibaca.",
            ],
            [
                'title' => 'Jalan kaki singkat yang mengubah suasana',
                'slug' => 'jalan-kaki-singkat',
                'category' => 'perjalanan',
                'excerpt' => 'Satu putaran di sekitar alun-alun kota rekaan memberi perspektif baru.',
                'content' => "Aku berjalan tanpa tujuan khusus di Kota Puspa. Di satu sisi jalan, seseorang menyiram tanaman; di sisi lain, kios kecil baru membuka pintu.\n\nKota dan orang-orang dalam catatan ini rekaan, tetapi kebiasaan berjalan pelan bisa dicoba di lingkungan masing-masing.",
            ],
            [
                'title' => 'Sup hangat dari sayuran yang tersisa',
                'slug' => 'sup-hangat-sayuran-sisa',
                'category' => 'dapur',
                'excerpt' => 'Resep bebas yang lahir dari bahan sederhana di lemari pendingin.',
                'content' => "Potongan wortel, kentang, dan daun bawang menjadi sup sederhana untuk makan malam. Tidak ada takaran pasti; cukup sesuaikan dengan bahan yang tersedia dan selera di rumah.\n\nCatatan ini adalah inspirasi memasak fiktif, bukan resep medis atau anjuran diet.",
            ],
            [
                'title' => 'Satu sore di stasiun Kota Awan',
                'slug' => 'sore-di-stasiun-kota-awan',
                'category' => 'perjalanan',
                'excerpt' => 'Catatan rekaan tentang menunggu kereta dan memperhatikan orang berlalu.',
                'content' => "Stasiun Kota Awan terasa lengang pada sore itu. Aku duduk dekat jendela, membaca beberapa halaman, dan melihat cahaya berubah di peron.\n\nKota, stasiun, dan tokoh dalam tulisan ini sepenuhnya fiktif.",
            ],
        ] as $index => $story) {
            Post::query()->firstOrCreate(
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
        }
    }
}
