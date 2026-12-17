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

    public function test_profile_seeds_village_home_services_announcements_and_pages(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Village/Home')
                ->where('settings.website_name', 'Desa Wana Asri')
                ->has('services', 3)
                ->has('announcements', 3));

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SiteContent/Index')
                ->has('items.data', 3));

        $this->get('/pengumuman')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SiteContent/Index')
                ->has('items.data', 3));

        $this->get('/profil-desa')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/ContentPage')
                ->where('page.title', 'Profil Desa Wana Asri'));
    }

    public function test_village_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('site_contents', 6);
        $this->assertDatabaseCount('pages', 2);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 6);
    }

    public function test_disabled_site_content_module_has_no_village_content_or_routes(): void
    {
        config(['cms.modules.site_content' => false]);

        $this->seed();

        $this->assertDatabaseCount('site_contents', 0);
        $this->get('/layanan')->assertNotFound();
        $this->get('/pengumuman')->assertNotFound();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 4));
    }
}
