<?php

namespace Tests\Feature;

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CompanyProfileWebsiteTest extends TestCase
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

        putenv('CMS_PROJECT_PROFILE=company_profile');
        $_ENV['CMS_PROJECT_PROFILE'] = 'company_profile';
        $_SERVER['CMS_PROJECT_PROFILE'] = 'company_profile';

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
            'cms.project_profile' => 'company_profile',
            'cms.modules.posts' => false,
            'cms.modules.site_content' => true,
        ]);
    }

    public function test_profile_seeds_complete_company_profile(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Home')
                ->where('settings.website_name', 'Lentera Energi Nusantara')
                ->has('services', 3)
                ->has('projects', 3)
                ->has('team', 4)
                ->has('testimonials', 3)
                ->has('stats', 4));

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Services')
                ->has('items.data', 6));

        $this->get('/layanan/audit-pemetaan-energi')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/ServiceDetail')
                ->where('item.title', 'Audit dan Pemetaan Energi'));

        $this->get('/proyek')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Projects')
                ->has('items.data', 6));

        $this->get('/proyek/fasilitas-manufaktur-bandung')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/ProjectDetail')
                ->where('item.title', 'Fasilitas Manufaktur Bandung'));

        $this->get('/tim')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Team')
                ->has('team', 6));

        $this->get('/testimoni')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Testimonials')
                ->has('testimonials', 4));

        $this->get('/tentang')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/About')
                ->where('page.title', 'Tentang Lentera Energi'));

        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Contact'));
    }

    public function test_public_lists_support_search_filters(): void
    {
        $this->seed();

        $this->get('/layanan?search=audit')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Services')
                ->has('items.data', 1)
                ->where('items.data.0.slug', 'audit-pemetaan-energi'));

        $this->get('/proyek?search=bandung')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Projects')
                ->has('items.data', 1)
                ->where('items.data.0.slug', 'fasilitas-manufaktur-bandung'));
    }

    public function test_company_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('site_contents', 22);
        $this->assertDatabaseCount('pages', 3);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 8);
    }

    public function test_disabled_site_content_module_hides_company_content_routes(): void
    {
        config(['cms.modules.site_content' => false]);

        $this->seed();

        $this->assertDatabaseCount('site_contents', 0);
        $this->get('/layanan')->assertNotFound();
        $this->get('/proyek')->assertNotFound();
        $this->get('/tim')->assertNotFound();
        $this->get('/testimoni')->assertNotFound();
        $this->get('/tentang')->assertOk();
        $this->get('/kontak')->assertOk();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 3)
                ->has('services', 0)
                ->has('projects', 0)
                ->has('team', 0)
                ->has('testimonials', 0));
    }
}
