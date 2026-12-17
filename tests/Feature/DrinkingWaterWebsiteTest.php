<?php

namespace Tests\Feature;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DrinkingWaterWebsiteTest extends TestCase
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

        putenv('CMS_PROJECT_PROFILE=drinking_water');
        $_ENV['CMS_PROJECT_PROFILE'] = 'drinking_water';
        $_SERVER['CMS_PROJECT_PROFILE'] = 'drinking_water';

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
            'cms.project_profile' => 'drinking_water',
            'cms.modules.posts' => true,
            'cms.modules.site_content' => true,
        ]);
    }

    public function test_homepage_renders_fictional_brand_and_featured_products(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Home')
                ->where('drinkingWater.name', 'Tirta Lembah')
                ->has('products', 4)
                ->where('products.0.name', 'Air Minum Tirta Lembah')
                ->has('drinkingWater.stats', 4)
                ->has('drinkingWater.process', 4)
                ->has('drinkingWater.testimonials', 3));
    }

    public function test_product_catalog_lists_each_public_packaging_option(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/produk')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Products')
                ->has('products', 6)
                ->where('products.1.size', '1.500 ml')
                ->where('products.5.category', 'Cup'));
    }

    public function test_about_and_gallery_pages_render_fictional_content(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/tentang')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/About')
                ->has('drinkingWater.locations', 3));

        $this->get('/galeri')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Gallery')
                ->has('products', 6));
    }

    public function test_quality_and_distribution_pages_render_fictional_content(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/kualitas')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Quality')
                ->has('drinkingWater.process', 4)
                ->has('drinkingWater.quality', 4));

        $this->get('/distribusi')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Distribution')
                ->has('drinkingWater.distribution', 3));
    }

    public function test_contact_page_uses_the_project_route_and_layout(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/kontak-kami')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/DrinkingWater/Contact'));

        $this->get('/kontak')->assertRedirect('/kontak-kami');
    }

    public function test_custom_project_homepage_is_included_in_the_sitemap(): void
    {
        $this->seedDrinkingWaterProfile();

        $sitemap = $this->get('/sitemap.xml')->assertOk()->getContent();

        $this->assertStringContainsString('<loc>'.url('/').'</loc>', $sitemap);
    }

    public function test_project_seeder_preserves_existing_content_when_repeated(): void
    {
        $this->seedDrinkingWaterProfile();

        $faq = Page::query()->where('slug', 'faq')->firstOrFail();
        $faq->update(['content' => 'Customized FAQ content']);

        $menu = Menu::query()->where('location', 'header')->firstOrFail();
        $customMenuItem = MenuItem::query()->create([
            'menu_id' => $menu->id,
            'label' => 'Custom link',
            'link_type' => 'custom',
            'url' => '/custom',
        ]);

        $this->seedDrinkingWaterProfile();

        $this->assertSame('Customized FAQ content', $faq->fresh()->content);
        $this->assertModelExists($customMenuItem);
        $this->assertDatabaseCount('pages', 4);
        $this->assertDatabaseCount('menu_items', 11);
    }

    public function test_disabled_site_content_module_hides_project_gallery_route(): void
    {
        $this->seedDrinkingWaterProfile();
        config(['cms.modules.site_content' => false]);

        $this->get('/galeri')->assertNotFound();
    }

    public function test_cctv_demo_routes_are_not_part_of_the_drinking_water_example(): void
    {
        $this->seedDrinkingWaterProfile();

        $this->get('/paket-cctv')->assertNotFound();
        $this->get('/paket-cctv/home-guardian-4')->assertNotFound();
    }

    private function seedDrinkingWaterProfile(): void
    {
        $this->seed();
    }
}
