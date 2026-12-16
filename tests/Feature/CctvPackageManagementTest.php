<?php

namespace Tests\Feature;

use App\Models\CctvPackage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CctvPackageManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_super_admin_can_open_package_manager(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->get('/admin/cctv-packages')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Admin/CctvPackages/Index')
                ->has('packages')
                ->has('categories', 3));
    }

    public function test_admin_can_create_published_package(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/cctv-packages', [
                'category_id' => 1,
                'name' => 'Test Secure 2',
                'slug' => '',
                'tagline' => 'Two camera demonstration',
                'description' => 'Fictional package.',
                'camera_count' => 2,
                'camera_type' => '4MP',
                'recorder_type' => 'NVR 4 channel',
                'storage' => '1 TB',
                'installation_included' => true,
                'remote_view_included' => true,
                'inclusions' => ['2 cameras', 'NVR'],
                'base_price' => 3000000,
                'promotional_price' => 2750000,
                'promotion_starts_at' => null,
                'promotion_ends_at' => null,
                'price_display_mode' => 'exact',
                'featured' => false,
                'sort_order' => 10,
                'status' => 'published',
                'seo_title' => null,
                'seo_description' => null,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('cctv_packages', [
            'slug' => 'test-secure-2',
            'status' => 'published',
        ]);
    }

    public function test_admin_can_update_package_and_inclusions(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $package = CctvPackage::where('slug', 'home-guardian-4')->firstOrFail();

        $this->actingAs($admin)
            ->put('/admin/cctv-packages/'.$package->id, [
                'category_id' => $package->category_id,
                'name' => 'Home Guardian 4',
                'slug' => 'home-guardian-4',
                'tagline' => 'Updated browser-tested tagline',
                'description' => $package->description,
                'camera_count' => 4,
                'camera_type' => '4MP indoor/outdoor',
                'recorder_type' => 'NVR 4 channel',
                'storage' => 'Hard disk 1 TB',
                'installation_included' => true,
                'remote_view_included' => true,
                'inclusions' => ['4 unit kamera 4MP', 'NVR 4 channel'],
                'base_price' => 4850000,
                'promotional_price' => 4390000,
                'promotion_starts_at' => null,
                'promotion_ends_at' => null,
                'price_display_mode' => 'exact',
                'featured' => true,
                'sort_order' => 1,
                'status' => 'published',
                'seo_title' => $package->seo_title,
                'seo_description' => $package->seo_description,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('cctv_packages', [
            'id' => $package->id,
            'tagline' => 'Updated browser-tested tagline',
        ]);
    }

    public function test_promotional_price_cannot_exceed_base_price(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/cctv-packages', [
                'category_id' => 1,
                'name' => 'Invalid Promo',
                'slug' => '',
                'tagline' => null,
                'description' => null,
                'camera_count' => 2,
                'camera_type' => null,
                'recorder_type' => null,
                'storage' => null,
                'installation_included' => true,
                'remote_view_included' => true,
                'inclusions' => [],
                'base_price' => 2000000,
                'promotional_price' => 2500000,
                'promotion_starts_at' => null,
                'promotion_ends_at' => null,
                'price_display_mode' => 'exact',
                'featured' => false,
                'sort_order' => 10,
                'status' => 'published',
                'seo_title' => null,
                'seo_description' => null,
            ])
            ->assertSessionHasErrors('promotional_price');
    }
}
