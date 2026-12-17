<?php

namespace Tests\Feature;

use App\Models\Permission;
use App\Models\Post;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\CoreCmsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminPostBulkActionsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(CoreCmsSeeder::class);
    }

    public function test_editor_can_archive_only_the_selected_posts(): void
    {
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'active' => true,
        ]);
        $firstPost = Post::factory()->create();
        $secondPost = Post::factory()->create();
        $unselectedPost = Post::factory()->create();

        $this->actingAs($editor)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$firstPost->id, $secondPost->id],
            ])
            ->assertRedirect(route('admin.posts.index'))
            ->assertSessionHas('success', '2 posts archived.');

        $this->assertSoftDeleted($firstPost);
        $this->assertSoftDeleted($secondPost);
        $this->assertNotSoftDeleted($unselectedPost);
    }

    public function test_author_cannot_bulk_archive_posts(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);
        $post = Post::factory()->create(['created_by' => $author->id]);

        $this->actingAs($author)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$post->id],
            ])
            ->assertForbidden();

        $this->assertNotSoftDeleted($post);
    }

    public function test_author_with_delete_permission_can_archive_only_owned_posts(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $authorRole->permissions()->attach(
            Permission::query()->where('slug', 'posts.delete')->firstOrFail()->id,
        );
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);
        $ownedPost = Post::factory()->create(['created_by' => $author->id]);
        $otherPost = Post::factory()->create();

        $this->actingAs($author)
            ->delete(route('admin.posts.destroy', $otherPost))
            ->assertForbidden();

        $this->actingAs($author)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$ownedPost->id, $otherPost->id],
            ])
            ->assertForbidden();

        $this->assertNotSoftDeleted($ownedPost);
        $this->assertNotSoftDeleted($otherPost);

        $this->actingAs($author)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$ownedPost->id],
            ])
            ->assertRedirect(route('admin.posts.index'));

        $this->assertSoftDeleted($ownedPost);
    }

    public function test_bulk_archive_rejects_duplicate_post_ids(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $post = Post::factory()->create();

        $this->actingAs($admin)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$post->id, $post->id],
            ])
            ->assertSessionHasErrors('post_ids.1');

        $this->assertNotSoftDeleted($post);
    }

    public function test_bulk_archive_rejects_soft_deleted_post_ids(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $post = Post::factory()->create();
        $post->delete();

        $this->actingAs($admin)
            ->post(route('admin.posts.bulk-archive'), [
                'post_ids' => [$post->id],
            ])
            ->assertSessionHasErrors('post_ids.0');

        $this->assertSoftDeleted($post);
    }
}
