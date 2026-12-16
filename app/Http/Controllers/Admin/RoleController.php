<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RoleController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        abort_unless($user instanceof User, 403);

        return Inertia::render('Admin/Roles/Index', [
            'roles' => Role::query()
                ->with('permissions:id,name,slug,group')
                ->withCount('users')
                ->orderBy('name')
                ->get(),
            'permissions' => $this->manageablePermissions($user),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();
        abort_unless($user instanceof User, 403);

        $data = $this->validateRole($request, $this->manageablePermissionIds($user));

        DB::transaction(function () use ($data): void {
            $role = Role::query()->create([
                'name' => $data['name'],
                'slug' => $this->uniqueSlug($data['name']),
                'description' => $data['description'] ?? null,
            ]);

            $role->permissions()->sync($data['permissions']);
        });

        return redirect()->route('admin.roles.index')->with('success', 'Role created.');
    }

    public function update(Request $request, Role $role): RedirectResponse
    {
        $this->ensureRoleIsEditable($role);

        $user = $request->user();
        abort_unless($user instanceof User, 403);

        $manageablePermissionIds = $this->manageablePermissionIds($user);
        $data = $this->validateRole($request, $manageablePermissionIds);

        DB::transaction(function () use ($data, $manageablePermissionIds, $role): void {
            $role->update([
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
            ]);

            $protectedPermissionIds = $role->permissions()
                ->whereNotIn('permissions.id', $manageablePermissionIds)
                ->pluck('permissions.id')
                ->all();

            $role->permissions()->sync(array_values(array_unique([
                ...$protectedPermissionIds,
                ...$data['permissions'],
            ])));
        });

        return redirect()->route('admin.roles.index')->with('success', 'Role updated.');
    }

    public function destroy(Role $role): RedirectResponse
    {
        if ($role->slug === 'super-admin') {
            throw ValidationException::withMessages([
                'role' => 'The Super Admin role cannot be deleted.',
            ]);
        }

        if ($role->users()->exists()) {
            throw ValidationException::withMessages([
                'role' => 'A role assigned to users cannot be deleted.',
            ]);
        }

        $role->delete();

        return redirect()->route('admin.roles.index')->with('success', 'Role deleted.');
    }

    /**
     * @param  array<int, int>  $manageablePermissionIds
     * @return array{name: string, description?: string|null, permissions: array<int, int>}
     */
    private function validateRole(Request $request, array $manageablePermissionIds): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:1000'],
            'permissions' => ['present', 'array'],
            'permissions.*' => [
                'required',
                'integer',
                'distinct',
                Rule::in($manageablePermissionIds),
            ],
        ]);
    }

    /**
     * @return Collection<int, Permission>
     */
    private function manageablePermissions(User $user): Collection
    {
        if ($user->role?->slug === 'super-admin') {
            return Permission::query()
                ->orderBy('group')
                ->orderBy('name')
                ->get();
        }

        if (! $user->role) {
            return new Collection;
        }

        return $user->role->permissions()
            ->orderBy('permissions.group')
            ->orderBy('permissions.name')
            ->get();
    }

    /**
     * @return array<int, int>
     */
    private function manageablePermissionIds(User $user): array
    {
        return $this->manageablePermissions($user)->modelKeys();
    }

    private function uniqueSlug(string $name): string
    {
        $baseSlug = Str::slug($name);
        $baseSlug = $baseSlug !== '' ? $baseSlug : 'role';
        $slug = $baseSlug;
        $counter = 2;

        while (Role::query()->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter;
            $counter++;
        }

        return $slug;
    }

    private function ensureRoleIsEditable(Role $role): void
    {
        if ($role->slug === 'super-admin') {
            throw ValidationException::withMessages([
                'role' => 'The Super Admin role cannot be modified.',
            ]);
        }
    }
}
