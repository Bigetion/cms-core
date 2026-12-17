<?php

namespace Tests\Feature;

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VillageWebsiteTest extends TestCase
{
    use RefreshDatabase;

    public function createApplication(): Application
    {
        $environmentKeys = ['CMS_PROJECT_PROFILE'];
        $previousValues = [];

        foreach ($environmentKeys as $key) {
            $previousValues[$key] = [
                'process' => getenv($key),
                'env' => $_ENV[$key] ?? null,
                'server' => $_SERVER[$key] ?? null,
                'had_env' => array_key_exists($key, $_ENV),
                'had_server' => array_key_exists($key, $_SERVER),
            ];
        }

        putenv('CMS_PROJECT_PROFILE=desa');
        $_ENV['CMS_PROJECT_PROFILE'] = 'desa';
        $_SERVER['CMS_PROJECT_PROFILE'] = 'desa';

        try {
            return parent::createApplication();
        } finally {
            foreach ($previousValues as $key => $values) {
                if ($values['process'] === false) {
                    putenv($key);
                } else {
                    putenv($key.'='.$values['process']);
                }

                if ($values['had_env']) {
                    $_ENV[$key] = $values['env'];
                } else {
                    unset($_ENV[$key]);
                }

                if ($values['had_server']) {
                    $_SERVER[$key] = $values['server'];
                } else {
                    unset($_SERVER[$key]);
                }
            }
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'cms.project_profile' => 'desa',
            'cms.modules.posts' => false,
            'cms.modules.site_content' => true,
        ]);
    }

    public function test_profile_seeds_complete_village_portal(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Home')
                ->where('settings.website_name', 'Desa Wana Asri')
                ->has('services', 3)
                ->has('announcements', 4)
                ->has('team', 4)
                ->has('gallery', 6)
                ->has('stats', 4));

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Services')
                ->has('items.data', 6));

        $this->get('/pengumuman')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Announcements')
                ->has('items.data', 6));

        $this->get('/profil-desa')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Profile')
                ->where('page.title', 'Profil Desa Wana Asri'));

        $this->get('/pemerintahan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Governance')
                ->has('team', 6));

        $this->get('/potensi-desa')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Potential')
                ->where('page.title', 'Potensi Desa'));

        $this->get('/data-publik')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Information')
                ->has('pages', 4));

        $this->get('/data-publik/anggaran-desa')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/InformationDetail')
                ->where('page.title', 'Anggaran Desa'));

        $this->get('/galeri')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Gallery')
                ->has('items', 6));

        $this->get('/layanan/surat-keterangan-domisili')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/ServiceDetail')
                ->where('item.title', 'Surat Keterangan Domisili'));

        $this->get('/pengumuman/jadwal-pelayanan-keliling')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/AnnouncementDetail')
                ->where('item.title', 'Jadwal Pelayanan Keliling'));
    }

    public function test_public_lists_support_search_filters(): void
    {
        $this->seed();

        $this->get('/layanan?search=domisili')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Services')
                ->has('items.data', 1)
                ->where('items.data.0.slug', 'surat-keterangan-domisili'));

        $this->get('/pengumuman?search=pelayanan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Announcements')
                ->has('items.data', 2));
    }

    public function test_village_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('site_contents', 24);
        $this->assertDatabaseCount('pages', 6);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 10);
    }

    public function test_disabled_site_content_module_has_no_village_content_or_routes(): void
    {
        config(['cms.modules.site_content' => false]);

        $this->seed();

        $this->assertDatabaseCount('site_contents', 0);
        $this->get('/layanan')->assertNotFound();
        $this->get('/pengumuman')->assertNotFound();
        $this->get('/pemerintahan')->assertNotFound();
        $this->get('/galeri')->assertNotFound();
        $this->get('/profil-desa')->assertOk();
        $this->get('/potensi-desa')->assertOk();
        $this->get('/data-publik')->assertOk();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 5)
                ->has('services', 0)
                ->has('announcements', 0)
                ->has('team', 0)
                ->has('gallery', 0));
    }
}
