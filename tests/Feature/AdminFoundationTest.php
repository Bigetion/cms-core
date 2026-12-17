<?php

namespace Tests\Feature;

use App\Models\Page;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminFoundationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_guest_cannot_open_admin_dashboard(): void
    {
        $this->get('/admin')->assertRedirect('/login');
    }

    public function test_super_admin_can_open_dashboard_and_user_management(): void
    {
        $user = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($user)
            ->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->has('metrics'));

        $this->actingAs($user)
            ->get('/admin/users')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Users/Index')
                ->has('users'));
    }

    public function test_author_cannot_manage_users(): void
    {
        $role = Role::where('slug', 'author')->firstOrFail();
        $user = User::factory()->create([
            'role_id' => $role->id,
            'active' => true,
        ]);

        $this->actingAs($user)
            ->get('/admin/users')
            ->assertForbidden();
    }

    public function test_editor_with_page_permission_can_open_page_manager(): void
    {
        $role = Role::where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create([
            'role_id' => $role->id,
            'active' => true,
        ]);

        $this->actingAs($editor)
            ->get('/admin/pages')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Pages/Index')
                ->has('pages'));
    }

    public function test_author_dashboard_does_not_expose_user_accounts_or_email_addresses(): void
    {
        $role = Role::where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $role->id,
            'active' => true,
        ]);
        User::factory()->create([
            'name' => 'Private team member',
            'email' => 'private-team@example.test',
            'role_id' => $role->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->where('canManageUsers', false)
                ->where('recentUsers', [])
                ->missing('metrics.users'));
    }

    public function test_page_create_and_edit_forms_require_their_write_permissions(): void
    {
        $role = Role::where('slug', 'author')->firstOrFail();
        $role->permissions()->sync(
            Permission::query()->where('slug', 'pages.view')->pluck('id'),
        );
        $viewer = User::factory()->create([
            'role_id' => $role->id,
            'active' => true,
        ]);
        $page = Page::query()->create([
            'title' => 'View only page',
            'slug' => 'view-only-page',
            'template' => 'default',
            'status' => 'draft',
        ]);

        $this->actingAs($viewer)->get('/admin/pages/create')->assertForbidden();
        $this->actingAs($viewer)->get("/admin/pages/{$page->id}/edit")->assertForbidden();
    }

    public function test_login_rejects_inactive_users(): void
    {
        $role = Role::where('slug', 'author')->firstOrFail();
        $user = User::factory()->create([
            'role_id' => $role->id,
            'active' => false,
            'password' => 'password',
        ]);

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ])->assertSessionHasErrors('email');
    }

    public function test_deactivated_user_with_an_existing_session_is_logged_out_of_admin(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $admin->update(['active' => false]);

        $this->actingAs($admin)
            ->get('/admin')
            ->assertRedirect('/login');

        $this->get('/admin')->assertRedirect('/login');
    }
}
