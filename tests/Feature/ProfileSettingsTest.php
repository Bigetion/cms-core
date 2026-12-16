<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProfileSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_from_profile_settings(): void
    {
        $this->get(route('admin.profile'))
            ->assertRedirect(route('login'));
    }

    public function test_authenticated_user_can_view_own_profile_settings(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get(route('admin.profile'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Profile')
                ->where('user.name', $user->name)
                ->where('user.email', $user->email));
    }

    public function test_user_can_update_profile_without_changing_access_fields(): void
    {
        $user = User::factory()->create(['active' => true]);

        $this->actingAs($user)
            ->patch(route('admin.profile.update'), [
                'name' => 'Updated profile',
                'email' => 'updated-profile@example.test',
                'role_id' => 999,
                'active' => false,
            ])
            ->assertRedirectToRoute('admin.profile')
            ->assertSessionHas('success', 'Profile updated.');

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Updated profile',
            'email' => 'updated-profile@example.test',
            'role_id' => null,
            'active' => true,
        ]);
    }

    public function test_user_cannot_change_email_to_another_accounts_email(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        $this->actingAs($user)
            ->patch(route('admin.profile.update'), [
                'name' => $user->name,
                'email' => $otherUser->email,
            ])
            ->assertSessionHasErrors('email');

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'email' => $user->email,
        ]);
    }

    public function test_user_can_change_password_after_confirming_current_password(): void
    {
        $user = User::factory()->create(['password' => 'current-password']);

        $this->actingAs($user)
            ->put(route('admin.profile.password.update'), [
                'current_password' => 'current-password',
                'password' => 'new-secure-password',
                'password_confirmation' => 'new-secure-password',
            ])
            ->assertRedirectToRoute('admin.profile')
            ->assertSessionHas('success', 'Password updated.');

        $this->assertTrue(Hash::check('new-secure-password', $user->fresh()->password));
    }

    public function test_user_cannot_change_password_with_an_incorrect_current_password(): void
    {
        $user = User::factory()->create(['password' => 'current-password']);

        $this->actingAs($user)
            ->put(route('admin.profile.password.update'), [
                'current_password' => 'incorrect-password',
                'password' => 'new-secure-password',
                'password_confirmation' => 'new-secure-password',
            ])
            ->assertSessionHasErrors('current_password');

        $this->assertTrue(Hash::check('current-password', $user->fresh()->password));
    }
}
