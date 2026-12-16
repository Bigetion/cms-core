<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NarmadaWebsiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_homepage_renders_narmada_brand_and_featured_products(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/Home')
                ->where('narmada.name', 'Narmada')
                ->has('products', 4)
                ->where('products.0.name', 'Narmada Galon'));
    }

    public function test_product_catalog_lists_each_public_packaging_option(): void
    {
        $this->get('/produk')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/Packages')
                ->has('products', 6)
                ->where('products.1.size', '1.500 ml')
                ->where('products.5.name', 'Rafa Cup'));
    }

    public function test_about_and_gallery_pages_render_narmada_content(): void
    {
        $this->get('/tentang')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/About')
                ->has('narmada.locations', 3));

        $this->get('/galeri')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/Gallery')
                ->has('products', 6));
    }

    public function test_sitemap_does_not_include_legacy_routes_that_now_redirect(): void
    {
        $sitemap = $this->get('/sitemap.xml')->assertOk()->getContent();

        $this->assertStringContainsString(url('/tentang'), $sitemap);
        $this->assertStringNotContainsString(url('/kontak'), $sitemap);
        $this->assertStringNotContainsString(url('/layanan'), $sitemap);
    }

    public function test_legacy_demo_paths_redirect_to_narmada_pages(): void
    {
        $this->get('/paket-cctv')->assertRedirect('/produk');
        $this->get('/paket-cctv/home-guardian-4')->assertRedirect('/produk');
        $this->get('/blog')->assertRedirect('/berita');
        $this->get('/kontak')->assertRedirect('/kontak-kami');
    }
}
