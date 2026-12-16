<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ActivityLogTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_editor_with_activity_permission_can_view_activity_log(): void
    {
        $editorRole = Role::where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $editorRole->id,
            'active' => true,
        ]);

        $this->actingAs($editor)
            ->get('/admin/activity-logs')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/ActivityLogs/Index')
                ->has('logs.data'));

        $this->assertDatabaseCount('activity_logs', 0);
    }

    public function test_author_without_activity_permission_cannot_view_activity_log(): void
    {
        $authorRole = Role::where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->get('/admin/activity-logs')
            ->assertForbidden();
    }

    public function test_successful_admin_mutations_are_recorded_without_request_payload(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $authorRole = Role::where('slug', 'author')->firstOrFail();
        $user = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($admin)
            ->put(route('admin.users.update', $user), [
                'name' => 'Updated Editor',
                'email' => $user->email,
                'password' => '',
                'role_id' => $authorRole->id,
                'active' => true,
            ])
            ->assertRedirect(route('admin.users.index'));

        $activityLog = ActivityLog::query()->sole();

        $this->assertSame($admin->id, $activityLog->user_id);
        $this->assertSame('admin.users.update', $activityLog->action);
        $this->assertSame('User', $activityLog->subject_type);
        $this->assertSame($user->id, $activityLog->subject_id);
        $this->assertArrayNotHasKey('password', $activityLog->getAttributes());
    }

    public function test_successful_resource_creations_record_the_subject_type(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $authorRole = Role::where('slug', 'author')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/users', [
                'name' => 'New Author',
                'email' => 'new-author@corecms.test',
                'password' => 'secure-password',
                'role_id' => $authorRole->id,
                'active' => true,
            ])
            ->assertRedirect(route('admin.users.index'));

        $activityLog = ActivityLog::query()->sole();

        $this->assertDatabaseHas('users', [
            'email' => 'new-author@corecms.test',
            'name' => 'New Author',
        ]);
        $this->assertSame('admin.users.store', $activityLog->action);
        $this->assertSame('User', $activityLog->subject_type);
        $this->assertNull($activityLog->subject_id);
    }

    public function test_nested_resource_creation_records_the_created_item_instead_of_its_parent(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $menu = Menu::factory()->create();

        $this->actingAs($admin)
            ->post("/admin/menus/{$menu->id}/items", [
                'label' => 'About us',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/about',
                'parent_id' => null,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertRedirect(route('admin.menus.index'));

        $activityLog = ActivityLog::query()->sole();

        $this->assertDatabaseHas('menu_items', [
            'menu_id' => $menu->id,
            'label' => 'About us',
        ]);
        $this->assertSame('MenuItem', $activityLog->subject_type);
        $this->assertNull($activityLog->subject_id);
    }

    public function test_nested_resource_update_records_the_specific_item_subject(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $menu = Menu::factory()->create();
        $item = MenuItem::factory()->create(['menu_id' => $menu->id]);

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$item->id}", [
                'label' => 'Updated item',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/updated',
                'parent_id' => null,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertRedirect(route('admin.menus.index'));

        $activityLog = ActivityLog::query()->sole();

        $this->assertDatabaseHas('menu_items', [
            'id' => $item->id,
            'label' => 'Updated item',
        ]);
        $this->assertSame('MenuItem', $activityLog->subject_type);
        $this->assertSame($item->id, $activityLog->subject_id);
    }

    public function test_validation_failures_are_not_recorded_as_successful_activity(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/users', [])
            ->assertSessionHasErrors(['name', 'email', 'password', 'role_id', 'active']);

        $this->assertDatabaseCount('activity_logs', 0);
    }

    public function test_forbidden_admin_mutations_are_not_recorded(): void
    {
        $authorRole = Role::where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->post('/admin/users', [])
            ->assertForbidden();

        $this->assertDatabaseCount('activity_logs', 0);
    }
}
