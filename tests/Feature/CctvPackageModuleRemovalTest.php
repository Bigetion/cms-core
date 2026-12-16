<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class CctvPackageModuleRemovalTest extends TestCase
{
    use RefreshDatabase;

    public function test_cctv_package_manager_route_is_not_available(): void
    {
        $this->get('/admin/cctv-packages')->assertNotFound();
    }

    public function test_cctv_public_routes_are_not_available(): void
    {
        $this->get('/paket-cctv')->assertNotFound();
        $this->get('/paket-cctv/demo')->assertNotFound();
    }

    public function test_cctv_demo_tables_are_removed_by_migrations(): void
    {
        $this->assertFalse(Schema::hasTable('cctv_packages'));
        $this->assertFalse(Schema::hasTable('cctv_categories'));
    }
}
