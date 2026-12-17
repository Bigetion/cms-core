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

    public function test_profile_seeds_company_home_services_and_about_page(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/CompanyProfile/Home')
                ->where('settings.website_name', 'Lentera Energi Nusantara')
                ->has('services', 3));

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SiteContent/Index')
                ->has('items.data', 3));

        $this->get('/tentang')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/ContentPage')
                ->where('page.title', 'Tentang Lentera Energi'));
    }

    public function test_company_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('site_contents', 3);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 5);
    }
}
