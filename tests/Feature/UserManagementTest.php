<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\CoreCmsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(CoreCmsSeeder::class);
    }

    public function test_super_admin_can_update_another_user_and_keep_the_existing_password_when_blank(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $user = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
            'password' => 'current-password',
        ]);
        $existingPasswordHash = $user->password;

        $this->actingAs($admin)
            ->put(route('admin.users.update', $user), [
                'name' => 'Updated account',
                'email' => 'updated-account@example.test',
                'password' => '',
                'role_id' => $authorRole->id,
                'active' => false,
            ])
            ->assertRedirect(route('admin.users.index'))
            ->assertSessionHas('success', 'User updated.');

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Updated account',
            'email' => 'updated-account@example.test',
            'role_id' => $authorRole->id,
            'active' => false,
        ]);
        $this->assertSame($existingPasswordHash, $user->fresh()->password);
    }

    public function test_super_admin_can_change_another_users_password(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $user = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($admin)
            ->put(route('admin.users.update', $user), [
                'name' => $user->name,
                'email' => $user->email,
                'password' => 'new-secure-password',
                'role_id' => $authorRole->id,
                'active' => true,
            ])
            ->assertRedirect(route('admin.users.index'));

        $this->assertTrue(Hash::check('new-secure-password', $user->fresh()->password));
    }

    public function test_super_admin_can_update_own_profile_without_changing_access(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->put(route('admin.users.update', $admin), [
                'name' => 'Updated Administrator',
                'email' => $admin->email,
                'password' => '',
                'role_id' => $admin->role_id,
                'active' => true,
            ])
            ->assertRedirect(route('admin.users.index'));

        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'name' => 'Updated Administrator',
            'role_id' => $admin->role_id,
            'active' => true,
        ]);
    }

    public function test_super_admin_cannot_change_own_role_or_deactivate_own_account(): void
    {
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();

        $this->actingAs($admin)
            ->put(route('admin.users.update', $admin), [
                'name' => $admin->name,
                'email' => $admin->email,
                'password' => '',
                'role_id' => $authorRole->id,
                'active' => false,
            ])
            ->assertSessionHasErrors(['role_id', 'active']);

        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'role_id' => $admin->role_id,
            'active' => true,
        ]);
    }

    public function test_user_without_user_management_permission_cannot_update_accounts(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);
        $target = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)
            ->put(route('admin.users.update', $target), [
                'name' => 'Unauthorized update',
                'email' => $target->email,
                'password' => '',
                'role_id' => $target->role_id,
                'active' => true,
            ])
            ->assertForbidden();

        $this->assertDatabaseHas('users', [
            'id' => $target->id,
            'name' => $target->name,
            'email' => $target->email,
        ]);
    }
}
