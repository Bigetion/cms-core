<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PasswordRecoveryTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_open_the_password_recovery_form(): void
    {
        $this->get(route('password.request'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/ForgotPassword'));
    }

    public function test_reset_link_opens_the_form_with_its_token_and_email(): void
    {
        $this->get(route('password.reset', [
            'token' => 'reset-token',
            'email' => 'editor@example.test',
        ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/ResetPassword')
                ->where('token', 'reset-token')
                ->where('email', 'editor@example.test'));
    }

    public function test_password_recovery_sends_a_reset_link_with_a_generic_response(): void
    {
        $user = User::factory()->create();
        Notification::fake();

        $this->from(route('password.request'))
            ->post(route('password.email'), ['email' => $user->email])
            ->assertRedirectBackWithoutErrors()
            ->assertSessionHas('success', 'If an account exists for that email, a password reset link will be sent.');

        Notification::assertSentTo($user, ResetPassword::class);
    }

    public function test_unknown_email_receives_the_same_password_recovery_response(): void
    {
        Notification::fake();

        $this->from(route('password.request'))
            ->post(route('password.email'), ['email' => 'unknown@example.test'])
            ->assertRedirectBackWithoutErrors()
            ->assertSessionHas('success', 'If an account exists for that email, a password reset link will be sent.');

        Notification::assertNothingSent();
    }

    public function test_valid_reset_token_changes_password_and_dispatches_reset_event(): void
    {
        $user = User::factory()->create(['password' => 'old-password']);
        $token = Password::createToken($user);
        Event::fake([PasswordReset::class]);

        $this->post(route('password.update'), [
            'token' => $token,
            'email' => $user->email,
            'password' => 'new-secure-password',
            'password_confirmation' => 'new-secure-password',
        ])
            ->assertRedirectToRoute('login')
            ->assertSessionHas('success', 'Your password has been reset. You can now sign in.');

        $this->assertTrue(Hash::check('new-secure-password', $user->fresh()->password));
        Event::assertDispatched(PasswordReset::class, fn (PasswordReset $event): bool => $event->user->is($user));
    }

    public function test_invalid_reset_token_does_not_change_password(): void
    {
        $user = User::factory()->create(['password' => 'old-password']);

        $this->post(route('password.update'), [
            'token' => 'invalid-token',
            'email' => $user->email,
            'password' => 'new-secure-password',
            'password_confirmation' => 'new-secure-password',
        ])->assertSessionHasErrors('email');

        $this->assertTrue(Hash::check('old-password', $user->fresh()->password));
    }
}
