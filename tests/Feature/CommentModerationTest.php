<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\PostComment;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\CoreCmsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CommentModerationTest extends TestCase
{
    use RefreshDatabase;

    private Post $post;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(CoreCmsSeeder::class);
        $this->post = Post::factory()->published()->create([
            'title' => 'Article with discussion',
            'slug' => 'article-with-discussion',
            'comments_enabled' => true,
        ]);
    }

    public function test_public_comments_wait_for_approval_and_only_approved_comments_are_visible(): void
    {
        $this->post('/berita/article-with-discussion/comments', [
            'author_name' => 'Pending Reader',
            'author_email' => 'pending@example.test',
            'content' => 'Please review this comment.',
        ])->assertRedirect();

        $this->assertDatabaseHas('post_comments', [
            'post_id' => $this->post->id,
            'author_email' => 'pending@example.test',
            'status' => 'pending',
        ]);

        $approved = PostComment::factory()->approved()->create([
            'post_id' => $this->post->id,
            'author_name' => 'Approved Reader',
            'author_email' => 'private@example.test',
            'content' => 'This comment is public.',
        ]);

        $this->get('/berita/article-with-discussion')
            ->assertOk()
            ->assertDontSee('private@example.test')
            ->assertInertia(fn (Assert $page) => $page
                ->component('Website/SentraGuard/Blog/Show')
                ->has('comments', 1)
                ->where('comments.0.id', $approved->id)
                ->where('comments.0.content', 'This comment is public.'));
    }

    public function test_comments_cannot_be_submitted_for_draft_or_closed_posts(): void
    {
        $this->post->update(['comments_enabled' => false]);

        $this->post('/berita/article-with-discussion/comments', $this->commentData())
            ->assertNotFound();

        $draft = Post::factory()->create(['slug' => 'draft-article']);
        $this->post("/berita/{$draft->slug}/comments", $this->commentData())
            ->assertNotFound();
    }

    public function test_editor_can_moderate_comments_and_author_cannot_open_the_queue(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create(['role_id' => $editorRole->id, 'active' => true]);
        $comment = PostComment::factory()->create(['post_id' => $this->post->id]);

        $this->actingAs($editor)
            ->get('/admin/comments')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Comments/Index')
                ->has('comments.data', 1));

        $this->actingAs($editor)
            ->patch("/admin/comments/{$comment->id}", ['status' => 'approved'])
            ->assertRedirect();

        $this->assertDatabaseHas('post_comments', [
            'id' => $comment->id,
            'status' => 'approved',
            'moderated_by' => $editor->id,
        ]);

        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create(['role_id' => $authorRole->id, 'active' => true]);

        $this->actingAs($author)->get('/admin/comments')->assertForbidden();
    }

    public function test_public_comment_submission_is_rate_limited(): void
    {
        for ($index = 1; $index <= 5; $index++) {
            $this->post('/berita/article-with-discussion/comments', $this->commentData([
                'author_email' => "reader{$index}@example.test",
            ]))->assertRedirect();
        }

        $this->post('/berita/article-with-discussion/comments', $this->commentData([
            'author_email' => 'reader6@example.test',
        ]))->assertTooManyRequests();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function commentData(array $overrides = []): array
    {
        return [
            'author_name' => 'A Reader',
            'author_email' => 'reader@example.test',
            'content' => 'A constructive comment.',
            ...$overrides,
        ];
    }
}
