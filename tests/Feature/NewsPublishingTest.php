<?php

namespace Tests\Feature;

use App\Models\Media;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\CoreCmsSeeder;
use Database\Seeders\NewsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class NewsPublishingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(CoreCmsSeeder::class);
    }

    public function test_public_blog_only_shows_posts_that_are_live(): void
    {
        $category = PostCategory::factory()->create();
        Post::factory()->published()->create([
            'category_id' => $category->id,
            'title' => 'Published article',
            'slug' => 'published-article',
        ]);
        Post::factory()->create(['slug' => 'draft-article']);
        Post::factory()->published()->create([
            'slug' => 'scheduled-article',
            'published_at' => now()->addDay(),
        ]);

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Website/SentraGuard/Blog/Index')
                ->has('posts.data', 1)
                ->where('posts.data.0.slug', 'published-article'));

        $this->get('/blog/draft-article')->assertNotFound();
        $this->get('/blog/scheduled-article')->assertNotFound();
    }

    public function test_author_can_create_drafts_but_cannot_publish_or_edit_another_authors_post(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create(['role_id' => $authorRole->id, 'active' => true]);
        $otherAuthor = User::factory()->create(['role_id' => $authorRole->id, 'active' => true]);

        $this->actingAs($author)
            ->post('/admin/posts', $this->postData())
            ->assertRedirect();

        $this->assertDatabaseHas('posts', [
            'title' => 'A useful draft',
            'slug' => 'a-useful-draft',
            'status' => 'draft',
            'created_by' => $author->id,
        ]);

        $this->actingAs($author)
            ->post('/admin/posts', $this->postData(['status' => 'published']))
            ->assertSessionHasErrors('status');

        $otherPost = Post::factory()->create([
            'created_by' => $otherAuthor->id,
            'status' => 'draft',
        ]);

        $this->actingAs($author)
            ->put("/admin/posts/{$otherPost->id}", $this->postData())
            ->assertForbidden();
    }

    public function test_editor_can_publish_a_post(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create(['role_id' => $editorRole->id, 'active' => true]);

        $this->actingAs($editor)
            ->post('/admin/posts', $this->postData([
                'title' => 'An editorial update',
                'status' => 'published',
            ]))
            ->assertRedirect();

        $this->assertDatabaseHas('posts', [
            'title' => 'An editorial update',
            'slug' => 'an-editorial-update',
            'status' => 'published',
            'created_by' => $editor->id,
        ]);
    }

    public function test_news_seeder_creates_publishable_articles_and_taxonomy(): void
    {
        $this->seed(NewsSeeder::class);

        $post = Post::query()->where('slug', 'hal-yang-perlu-diperiksa-sebelum-memasang-cctv-di-rumah')->firstOrFail();

        $this->assertSame('published', $post->status);
        $this->assertSame('Panduan', $post->category->name);
        $this->assertEqualsCanonicalizing(
            ['Rumah', 'Instalasi', 'Kamera'],
            $post->tags()->pluck('name')->all(),
        );
    }

    public function test_media_referenced_by_a_post_cannot_be_deleted(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $media = Media::query()->create([
            'original_name' => 'featured.jpg',
            'stored_name' => 'featured.jpg',
            'disk' => 'public',
            'path' => 'media/featured.jpg',
            'mime_type' => 'image/jpeg',
            'size' => 100,
            'uploaded_by' => $admin->id,
        ]);
        Post::factory()->create(['featured_media_id' => $media->id]);

        $this->actingAs($admin)
            ->delete("/admin/media/{$media->id}")
            ->assertSessionHasErrors('media');

        $this->assertDatabaseHas('media', ['id' => $media->id, 'deleted_at' => null]);

        $document = Media::query()->create([
            'original_name' => 'manual.pdf',
            'stored_name' => 'manual.pdf',
            'disk' => 'public',
            'path' => 'media/manual.pdf',
            'mime_type' => 'application/pdf',
            'size' => 100,
            'uploaded_by' => $admin->id,
        ]);

        $this->actingAs($admin)
            ->post('/admin/posts', $this->postData(['featured_media_id' => $document->id]))
            ->assertSessionHasErrors('featured_media_id');
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function postData(array $overrides = []): array
    {
        return [
            'title' => 'A useful draft',
            'slug' => '',
            'excerpt' => 'A short article summary.',
            'content' => 'First paragraph.'."\n\n".'Second paragraph.',
            'category_id' => '',
            'tag_ids' => [],
            'featured_media_id' => '',
            'status' => 'draft',
            'published_at' => '',
            'seo_title' => '',
            'seo_description' => '',
            'canonical_url' => '',
            'robots_index' => true,
            'robots_follow' => true,
            'comments_enabled' => true,
            ...$overrides,
        ];
    }
}
