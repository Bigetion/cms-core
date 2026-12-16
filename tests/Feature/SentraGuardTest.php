<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SentraGuardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_homepage_renders_seeded_published_packages(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/Home')
                ->has('packages', 3));
    }

    public function test_package_listing_only_shows_published_packages(): void
    {
        \App\Models\CctvPackage::query()->create([
            'name' => 'Hidden Draft Package',
            'slug' => 'hidden-draft-package',
            'status' => 'draft',
            'price_display_mode' => 'quote',
        ]);

        $this->get('/paket-cctv')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/Packages')
                ->has('packages', 3));
    }

    public function test_published_package_detail_opens(): void
    {
        $this->get('/paket-cctv/home-guardian-4')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/SentraGuard/PackageDetail')
                ->where('package.name', 'Home Guardian 4'));
    }

    public function test_draft_package_detail_is_not_public(): void
    {
        \App\Models\CctvPackage::query()->create([
            'name' => 'Hidden Draft',
            'slug' => 'hidden-draft',
            'status' => 'draft',
            'price_display_mode' => 'quote',
        ]);

        $this->get('/paket-cctv/hidden-draft')->assertNotFound();
    }
}
