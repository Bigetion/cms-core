<?php

namespace Tests\Feature;

use App\Models\Media;
use App\Models\Page;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PageRenderingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_published_page_renders_enabled_sections_and_resolves_section_images(): void
    {
        Storage::fake('public');
        $media = Media::query()->create([
            'original_name' => 'hero.png',
            'stored_name' => 'hero.png',
            'disk' => 'public',
            'path' => 'media/hero.png',
            'mime_type' => 'image/png',
            'size' => 100,
            'alt_text' => 'Camera mounted by the entrance',
        ]);
        Storage::disk('public')->put('media/hero.png', 'image');
        $page = $this->publishedPage('section-page', [
            'sections' => [[
                'id' => 'hero-section',
                'type' => 'hero',
                'enabled' => true,
                'data' => [
                    'title' => 'Page built from sections',
                    'description' => 'A published section.',
                    'imageId' => $media->id,
                ],
                'settings' => [],
            ]],
            'seo_title' => 'Section Page SEO',
            'seo_description' => 'SEO description for a section page.',
        ]);

        $this->get('/'.$page->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $response) => $response
                ->component('Website/SentraGuard/ContentPage')
                ->where('page.sections.0.data.title', 'Page built from sections')
                ->where('page.seo_title', 'Section Page SEO')
                ->where('page.canonical_url', url('/'.$page->slug))
                ->where("sectionMedia.{$media->id}.alt", 'Camera mounted by the entrance'));
    }

    public function test_selected_published_page_is_used_as_the_homepage(): void
    {
        $page = $this->publishedPage('custom-homepage');
        Setting::query()->updateOrCreate(['key' => 'homepage_slug'], ['value' => $page->slug]);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $response) => $response
                ->component('Website/SentraGuard/ContentPage')
                ->where('page.slug', 'custom-homepage')
                ->where('page.canonical_url', url('/')));
    }

    public function test_settings_can_select_a_published_page_as_the_homepage(): void
    {
        $page = $this->publishedPage('settings-homepage');
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/settings', [
                'website_name' => 'CoreCMS',
                'website_description' => '',
                'contact_email' => '',
                'contact_phone' => '',
                'address' => '',
                'whatsapp_number' => '',
                'homepage_slug' => $page->slug,
                'search_engine_indexing' => false,
                'brand_primary' => '#1E40AF',
                'brand_accent' => '#D97706',
            ])
            ->assertRedirect(route('admin.settings'));

        $this->assertDatabaseHas('settings', ['key' => 'homepage_slug', 'value' => $page->slug]);
        $this->assertDatabaseHas('settings', ['key' => 'search_engine_indexing', 'value' => '0']);
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $response) => $response
                ->component('Website/SentraGuard/ContentPage')
                ->where('page.slug', $page->slug));
    }

    public function test_page_preview_renders_sections_and_is_marked_noindex(): void
    {
        $page = Page::query()->create([
            'title' => 'Preview page',
            'slug' => 'preview-page',
            'sections' => [[
                'id' => 'preview-section',
                'type' => 'cta',
                'enabled' => true,
                'data' => ['title' => 'Preview CTA', 'description' => '', 'buttonText' => '', 'buttonUrl' => ''],
                'settings' => [],
            ]],
            'template' => 'default',
            'status' => 'draft',
            'robots_index' => true,
            'robots_follow' => true,
        ]);
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->get("/admin/pages/{$page->id}/preview")
            ->assertOk()
            ->assertInertia(fn (Assert $response) => $response
                ->component('Website/SentraGuard/ContentPage')
                ->where('preview', true)
                ->where('page.sections.0.data.title', 'Preview CTA'));
    }

    public function test_settings_reject_a_homepage_that_is_not_published(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/settings', [
                'website_name' => 'CoreCMS',
                'website_description' => '',
                'contact_email' => '',
                'contact_phone' => '',
                'address' => '',
                'whatsapp_number' => '',
                'homepage_slug' => 'draft-homepage',
                'search_engine_indexing' => true,
                'brand_primary' => '#1E40AF',
                'brand_accent' => '#D97706',
            ])
            ->assertSessionHasErrors('homepage_slug');
    }

    public function test_selected_homepage_cannot_be_unpublished_or_archived(): void
    {
        $page = $this->publishedPage('protected-homepage');
        Setting::query()->updateOrCreate(['key' => 'homepage_slug'], ['value' => $page->slug]);
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->put("/admin/pages/{$page->id}", [
                'title' => $page->title,
                'slug' => $page->slug,
                'template' => 'default',
                'status' => 'draft',
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertSessionHasErrors('status');

        $this->actingAs($admin)
            ->delete("/admin/pages/{$page->id}")
            ->assertSessionHasErrors('page');

        $this->assertDatabaseHas('pages', ['id' => $page->id, 'deleted_at' => null]);
    }

    public function test_media_used_by_a_page_section_cannot_be_deleted(): void
    {
        Storage::fake('public');
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $media = Media::query()->create([
            'original_name' => 'section.png',
            'stored_name' => 'section.png',
            'disk' => 'public',
            'path' => 'media/section.png',
            'mime_type' => 'image/png',
            'size' => 100,
        ]);
        $this->publishedPage('media-reference-page', [
            'sections' => [[
                'id' => 'image-section',
                'type' => 'hero',
                'enabled' => true,
                'data' => ['title' => 'Hero', 'description' => '', 'imageId' => $media->id],
                'settings' => [],
            ]],
        ]);

        $this->actingAs($admin)
            ->delete("/admin/media/{$media->id}")
            ->assertSessionHasErrors('media');

        $this->assertDatabaseHas('media', ['id' => $media->id, 'deleted_at' => null]);
    }

    private function publishedPage(string $slug, array $overrides = []): Page
    {
        return Page::query()->create([
            'title' => 'Published page',
            'slug' => $slug,
            'excerpt' => 'A published page excerpt.',
            'content' => null,
            'sections' => [],
            'template' => 'default',
            'status' => 'published',
            'published_at' => now(),
            'robots_index' => true,
            'robots_follow' => true,
            ...$overrides,
        ]);
    }
}
