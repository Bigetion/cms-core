<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Users/Index', [
            'users' => User::query()
                ->with('role')
                ->latest()
                ->paginate(20),
            'roles' => Role::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role_id' => ['required', 'integer', 'exists:roles,id'],
            'active' => ['required', 'boolean'],
        ]);

        $this->ensureRoleIsAssignable($request, (int) $data['role_id']);

        User::query()->create($data);

        return redirect()->route('admin.users.index')->with('success', 'User created.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user): RedirectResponse
    {
        $this->authorizeTargetUser($request, $user);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8'],
            'role_id' => ['required', 'integer', 'exists:roles,id'],
            'active' => ['required', 'boolean'],
        ]);

        $this->ensureRoleIsAssignable($request, (int) $data['role_id']);

        if ($user->is($request->user())) {
            $errors = [];

            if ((int) $data['role_id'] !== $user->role_id) {
                $errors['role_id'] = 'You cannot change your own role.';
            }

            if (! $data['active']) {
                $errors['active'] = 'You cannot deactivate your own account.';
            }

            if ($errors !== []) {
                throw ValidationException::withMessages($errors);
            }
        }

        if (blank($data['password'])) {
            unset($data['password']);
        }

        $user->update($data);

        return redirect()->route('admin.users.index')->with('success', 'User updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, User $user): RedirectResponse
    {
        $this->authorizeTargetUser($request, $user);

        if ($user->is($request->user())) {
            abort(422, 'You cannot delete your own account.');
        }

        $user->delete();

        return redirect()->route('admin.users.index')->with('success', 'User deleted.');
    }

    private function authorizeTargetUser(Request $request, User $user): void
    {
        $actor = $request->user();
        abort_unless($actor instanceof User, 403);

        abort_unless(
            $user->role?->slug !== 'super-admin' || $actor->role?->slug === 'super-admin',
            403,
        );
    }

    private function ensureRoleIsAssignable(Request $request, int $roleId): void
    {
        $role = Role::query()->findOrFail($roleId);

        if ($role->slug === 'super-admin' && $request->user()?->role?->slug !== 'super-admin') {
            throw ValidationException::withMessages([
                'role_id' => 'Only a Super Admin can assign the Super Admin role.',
            ]);
        }
    }
}
