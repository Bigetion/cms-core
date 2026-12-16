<?php

namespace Tests\Feature;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RoleManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_super_admin_can_view_role_management(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->get('/admin/roles')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Roles/Index')
                ->has('roles', 4)
                ->has('permissions'));
    }

    public function test_super_admin_can_create_roles_with_permissions(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $pagePermission = Permission::where('slug', 'pages.view')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/roles', [
                'name' => 'Content Reviewer',
                'description' => 'Reviews page content.',
                'permissions' => [$pagePermission->id],
            ])
            ->assertRedirect(route('admin.roles.index'));

        $role = Role::where('slug', 'content-reviewer')->firstOrFail();

        $this->assertSame('Reviews page content.', $role->description);
        $this->assertSame([$pagePermission->id], $role->permissions()->pluck('permissions.id')->all());
    }

    public function test_role_manager_cannot_grant_permissions_they_do_not_have(): void
    {
        $userManagementPermission = Permission::where('slug', 'users.manage')->firstOrFail();
        $role = Role::query()->create([
            'name' => 'Limited User Manager',
            'slug' => 'limited-user-manager',
        ]);
        $role->permissions()->sync([$userManagementPermission->id]);
        $roleManager = User::factory()->create([
            'role_id' => $role->id,
            'active' => true,
        ]);

        $this->actingAs($roleManager)
            ->post('/admin/roles', [
                'name' => 'Escalated Role',
                'permissions' => [
                    $userManagementPermission->id,
                    Permission::where('slug', 'pages.delete')->value('id'),
                ],
            ])
            ->assertSessionHasErrors('permissions.1');

        $this->assertDatabaseMissing('roles', ['slug' => 'escalated-role']);
    }

    public function test_role_manager_preserves_permissions_outside_their_scope(): void
    {
        $userManagementPermission = Permission::where('slug', 'users.manage')->firstOrFail();
        $pagePermission = Permission::where('slug', 'pages.view')->firstOrFail();
        $managedRole = Role::query()->create([
            'name' => 'Content and User Manager',
            'slug' => 'content-and-user-manager',
        ]);
        $managedRole->permissions()->sync([$userManagementPermission->id, $pagePermission->id]);

        $managerRole = Role::query()->create([
            'name' => 'Limited User Manager',
            'slug' => 'limited-user-manager',
        ]);
        $managerRole->permissions()->sync([$userManagementPermission->id]);
        $roleManager = User::factory()->create([
            'role_id' => $managerRole->id,
            'active' => true,
        ]);

        $this->actingAs($roleManager)
            ->put(route('admin.roles.update', $managedRole), [
                'name' => $managedRole->name,
                'description' => '',
                'permissions' => [$userManagementPermission->id],
            ])
            ->assertRedirect(route('admin.roles.index'));

        $this->assertEqualsCanonicalizing(
            [$userManagementPermission->id, $pagePermission->id],
            $managedRole->fresh()->permissions()->pluck('permissions.id')->all(),
        );
    }

    public function test_super_admin_role_and_roles_assigned_to_users_cannot_be_deleted(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $superAdminRole = Role::where('slug', 'super-admin')->firstOrFail();
        $authorRole = Role::where('slug', 'author')->firstOrFail();
        User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($admin)
            ->put(route('admin.roles.update', $superAdminRole), [
                'name' => 'Renamed Super Admin',
                'description' => 'Invalid change.',
                'permissions' => [],
            ])
            ->assertSessionHasErrors('role');

        $this->actingAs($admin)
            ->delete(route('admin.roles.destroy', $superAdminRole))
            ->assertSessionHasErrors('role');

        $this->actingAs($admin)
            ->delete(route('admin.roles.destroy', $authorRole))
            ->assertSessionHasErrors('role');

        $this->assertDatabaseHas('roles', ['id' => $superAdminRole->id, 'slug' => 'super-admin']);
        $this->assertDatabaseHas('roles', ['id' => $authorRole->id]);
    }

    public function test_users_without_user_management_permission_cannot_manage_roles(): void
    {
        $authorRole = Role::where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->get('/admin/roles')
            ->assertForbidden();
    }
}
