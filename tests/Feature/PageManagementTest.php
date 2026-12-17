<?php

namespace Tests\Feature;

use App\Models\Page;
use App\Models\PageRevision;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class PageManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    private function admin(): User
    {
        return User::where('email', 'admin@corecms.test')->firstOrFail();
    }

    public function test_super_admin_can_create_and_publish_page(): void
    {
        $this->actingAs($this->admin())
            ->post('/admin/pages', [
                'title' => 'About CoreCMS',
                'slug' => 'about',
                'excerpt' => 'About this website.',
                'content' => 'CoreCMS public content.',
                'sections' => [],
                'featured_media_id' => null,
                'template' => 'default',
                'status' => 'published',
                'published_at' => now()->subMinute()->toISOString(),
                'seo_title' => 'About CoreCMS',
                'seo_description' => 'Learn about CoreCMS.',
                'canonical_url' => null,
                'og_title' => null,
                'og_description' => null,
                'og_media_id' => null,
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('pages', [
            'slug' => 'about',
            'status' => 'published',
        ]);

        $this->get('/about')->assertOk();
    }

    public function test_super_admin_can_save_tiptap_document_as_page_content(): void
    {
        $content = json_encode([
            'type' => 'doc',
            'content' => [
                [
                    'type' => 'paragraph',
                    'content' => [['type' => 'text', 'text' => 'Formatted page content']],
                ],
            ],
        ], JSON_THROW_ON_ERROR);

        $this->actingAs($this->admin())
            ->post('/admin/pages', [
                'title' => 'Rich content page',
                'slug' => 'rich-content-page',
                'content' => $content,
                'template' => 'default',
                'status' => 'draft',
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('pages', [
            'slug' => 'rich-content-page',
            'content' => $content,
        ]);
    }

    public function test_page_content_over_the_limit_is_rejected(): void
    {
        $this->actingAs($this->admin())
            ->post('/admin/pages', [
                'title' => 'Oversized page',
                'content' => str_repeat('x', 100001),
            ])
            ->assertSessionHasErrors('content');

        $this->assertDatabaseMissing('pages', ['title' => 'Oversized page']);
    }

    public function test_author_cannot_create_a_published_page_without_publish_permission(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->post('/admin/pages', [
                'title' => 'Unapproved page',
                'slug' => 'unapproved-page',
                'template' => 'default',
                'status' => 'published',
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertSessionHasErrors('status');

        $this->assertDatabaseMissing('pages', ['slug' => 'unapproved-page']);
    }

    public function test_author_cannot_update_an_already_published_page(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);
        $page = Page::factory()->create([
            'title' => 'Published page',
            'slug' => 'published-page',
            'status' => 'published',
        ]);

        $this->actingAs($author)
            ->put('/admin/pages/'.$page->id, [
                'title' => 'Changed by author',
                'slug' => 'published-page',
                'template' => 'default',
                'status' => 'draft',
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertForbidden();

        $this->assertDatabaseHas('pages', [
            'id' => $page->id,
            'title' => 'Published page',
            'status' => 'published',
        ]);
    }

    public function test_author_cannot_restore_a_published_revision_to_a_draft_page(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);
        $page = Page::factory()->create([
            'title' => 'Draft page',
            'slug' => 'draft-page',
            'status' => 'draft',
        ]);
        $snapshot = $page->fresh()->toArray();
        $snapshot['status'] = 'published';
        $revision = PageRevision::query()->create([
            'page_id' => $page->id,
            'created_by' => $author->id,
            'snapshot' => $snapshot,
            'label' => 'Published snapshot',
        ]);

        $this->actingAs($author)
            ->post('/admin/pages/'.$page->id.'/revisions/'.$revision->id.'/restore')
            ->assertSessionHasErrors('revision');

        $this->assertDatabaseHas('pages', [
            'id' => $page->id,
            'status' => 'draft',
        ]);
    }

    public function test_duplicate_slug_is_safely_disambiguated(): void
    {
        Page::factory()->create([
            'title' => 'Existing',
            'slug' => 'existing',
            'status' => 'draft',
        ]);

        $this->actingAs($this->admin())
            ->post('/admin/pages', [
                'title' => 'Existing',
                'slug' => 'existing',
                'excerpt' => null,
                'content' => null,
                'sections' => [],
                'featured_media_id' => null,
                'template' => 'default',
                'status' => 'draft',
                'published_at' => null,
                'seo_title' => null,
                'seo_description' => null,
                'canonical_url' => null,
                'og_title' => null,
                'og_description' => null,
                'og_media_id' => null,
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('pages', ['slug' => 'existing-2']);
    }

    public function test_draft_page_is_not_publicly_visible(): void
    {
        Page::factory()->create([
            'title' => 'Private Draft',
            'slug' => 'private-draft',
            'status' => 'draft',
        ]);

        $this->get('/private-draft')->assertNotFound();
    }

    public function test_page_update_creates_and_can_restore_a_revision(): void
    {
        $page = Page::factory()->create([
            'title' => 'Original title',
            'slug' => 'revision-page',
            'status' => 'draft',
        ]);
        PageRevision::query()->create([
            'page_id' => $page->id,
            'created_by' => $this->admin()->id,
            'snapshot' => $page->fresh()->toArray(),
            'label' => 'Original',
        ]);

        $this->actingAs($this->admin())
            ->put('/admin/pages/'.$page->id, [
                'title' => 'Updated title',
                'slug' => 'revision-page',
                'excerpt' => null,
                'content' => null,
                'sections' => [],
                'featured_media_id' => null,
                'template' => 'default',
                'status' => 'draft',
                'published_at' => null,
                'seo_title' => null,
                'seo_description' => null,
                'canonical_url' => null,
                'og_title' => null,
                'og_description' => null,
                'og_media_id' => null,
                'robots_index' => true,
                'robots_follow' => true,
            ])
            ->assertRedirect();

        $revision = $page->revisions()->firstOrFail();

        $this->actingAs($this->admin())
            ->post('/admin/pages/'.$page->id.'/revisions/'.$revision->id.'/restore')
            ->assertRedirect();

        $this->assertDatabaseHas('pages', [
            'id' => $page->id,
            'title' => 'Original title',
        ]);
    }

    public function test_disallowed_media_upload_is_rejected(): void
    {
        $this->actingAs($this->admin())
            ->post('/admin/media', [
                'file' => UploadedFile::fake()->create('malware.exe', 100, 'application/x-msdownload'),
                'alt_text' => null,
                'caption' => null,
            ])
            ->assertSessionHasErrors('file');
    }
}
