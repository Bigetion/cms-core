<?php

namespace Tests\Feature;

use Database\Seeders\CoreCmsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectProfileSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_blank_profile_seeds_core_without_previous_project_content(): void
    {
        config([
            'cms.project_profile' => 'blank',
            'cms.modules.posts' => false,
            'cms.modules.site_content' => false,
        ]);

        $this->seed();

        $this->assertDatabaseHas('roles', ['slug' => 'super-admin']);
        $this->assertDatabaseMissing('pages', ['slug' => 'tentang']);
        $this->assertDatabaseMissing('posts', ['slug' => 'mengenal-ragam-kemasan-narmada']);
        $this->assertDatabaseMissing('settings', ['key' => 'website_name', 'value' => 'Air Minum Narmada']);
        $this->assertDatabaseMissing('permissions', ['slug' => 'posts.view']);
        $this->assertDatabaseMissing('permissions', ['slug' => 'site-content.manage']);
    }

    public function test_unregistered_project_profile_is_rejected(): void
    {
        config(['cms.project_profile' => 'desa']);

        $this->expectException(\RuntimeException::class);

        $this->seed();
    }

    public function test_disabled_modules_remove_their_existing_permissions(): void
    {
        $this->seed(CoreCmsSeeder::class);

        config([
            'cms.modules.posts' => false,
            'cms.modules.site_content' => false,
        ]);

        $this->seed(CoreCmsSeeder::class);

        $this->assertDatabaseMissing('permissions', ['slug' => 'posts.view']);
        $this->assertDatabaseMissing('permissions', ['slug' => 'site-content.manage']);
    }
}
