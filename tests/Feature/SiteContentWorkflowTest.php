<?php

namespace Tests\Feature;

use App\Models\Media;
use App\Models\Role;
use App\Models\SiteContent;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteContentWorkflowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_editor_can_create_and_update_site_content(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'active' => true,
        ]);

        $this->actingAs($editor)
            ->get('/admin/site-content/create')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/SiteContent/Editor')
                ->has('types.service')
                ->has('media'));

        $this->actingAs($editor)
            ->post('/admin/site-content', $this->contentData())
            ->assertRedirect();

        $content = SiteContent::query()->where('title', 'Managed Services')->firstOrFail();
        $this->assertDatabaseHas('site_contents', [
            'id' => $content->id,
            'type' => 'service',
            'slug' => 'managed-services',
            'status' => 'published',
            'created_by' => $editor->id,
        ]);

        $this->actingAs($editor)
            ->get("/admin/site-content/{$content->id}/edit")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/SiteContent/Editor')
                ->where('item.slug', 'managed-services'));

        $this->actingAs($editor)
            ->put("/admin/site-content/{$content->id}", [
                ...$this->contentData(),
                'title' => 'Service Planning',
                'slug' => 'service-planning',
            ])
            ->assertRedirect("/admin/site-content/{$content->id}/edit");

        $this->assertDatabaseHas('site_contents', [
            'id' => $content->id,
            'title' => 'Service Planning',
            'slug' => 'service-planning',
            'updated_by' => $editor->id,
        ]);
    }

    public function test_public_collections_and_detail_pages_only_show_published_content(): void
    {
        $published = SiteContent::factory()->published()->create([
            'type' => 'service',
            'slug' => 'published-service',
            'title' => 'Published service',
            'sort_order' => 0,
        ]);
        SiteContent::factory()->create([
            'type' => 'service',
            'slug' => 'draft-service',
            'status' => 'draft',
        ]);
        SiteContent::factory()->create([
            'type' => 'service',
            'slug' => 'scheduled-service',
            'status' => 'published',
            'published_at' => now()->addDay(),
        ]);

        $this->get('/layanan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Website/SiteContent/Index')
                ->has('items.data', 1)
                ->where('items.data.0.slug', $published->slug));

        $this->get('/layanan/published-service')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Website/SiteContent/Show')
                ->where('item.slug', $published->slug));

        $this->get('/layanan/draft-service')->assertNotFound();
        $this->get('/layanan/scheduled-service')->assertNotFound();
    }

    public function test_generated_slug_skips_a_slug_reserved_by_trashed_content(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'active' => true,
        ]);
        $trashed = SiteContent::factory()->create([
            'type' => 'service',
            'title' => 'Managed Services',
            'slug' => 'managed-services',
        ]);
        $trashed->delete();

        $this->actingAs($editor)
            ->post('/admin/site-content', $this->contentData([
                'title' => 'Managed Services',
            ]))
            ->assertRedirect();

        $this->assertDatabaseHas('site_contents', [
            'type' => 'service',
            'slug' => 'managed-services-2',
            'deleted_at' => null,
        ]);
    }

    public function test_site_content_validates_testimonial_ratings_and_safe_action_urls(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'active' => true,
        ]);
        $contentCount = SiteContent::query()->count();

        $this->actingAs($editor)
            ->post('/admin/site-content', $this->contentData([
                'type' => 'testimonial',
                'rating' => 6,
            ]))
            ->assertSessionHasErrors('rating');

        $this->actingAs($editor)
            ->post('/admin/site-content', $this->contentData([
                'action_url' => 'javascript:alert(1)',
            ]))
            ->assertSessionHasErrors('action_url');

        $this->actingAs($editor)
            ->post('/admin/site-content', $this->contentData([
                'type' => 'gallery',
            ]))
            ->assertSessionHasErrors('featured_media_id');

        $this->assertDatabaseCount('site_contents', $contentCount);
    }

    public function test_media_referenced_by_site_content_cannot_be_deleted(): void
    {
        Storage::fake('public');
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $path = 'media/service-image.png';
        Storage::disk('public')->put($path, 'image');
        $media = Media::query()->create([
            'original_name' => 'service-image.png',
            'stored_name' => 'service-image.png',
            'disk' => 'public',
            'path' => $path,
            'mime_type' => 'image/png',
            'size' => 5,
        ]);
        $content = SiteContent::factory()->create([
            'featured_media_id' => $media->id,
        ]);

        $this->actingAs($admin)
            ->delete(route('admin.media.destroy', $media))
            ->assertSessionHasErrors('media');

        $this->assertNotSoftDeleted($media);
        $this->assertDatabaseHas('site_contents', [
            'id' => $content->id,
            'featured_media_id' => $media->id,
        ]);
        $this->assertTrue(Storage::disk('public')->exists($path));
    }

    public function test_author_cannot_manage_site_content(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->get('/admin/site-content')
            ->assertForbidden();

        $this->actingAs($author)
            ->post('/admin/site-content', $this->contentData())
            ->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function contentData(array $overrides = []): array
    {
        return [
            'type' => 'service',
            'title' => 'Managed Services',
            'slug' => '',
            'subtitle' => 'Site planning',
            'excerpt' => 'A sample service description.',
            'body' => 'Plan a system for the site.',
            'featured_media_id' => null,
            'action_label' => 'Contact us',
            'action_url' => '/kontak',
            'event_at' => null,
            'rating' => null,
            'sort_order' => 1,
            'status' => 'published',
            'published_at' => null,
            ...$overrides,
        ];
    }
}
