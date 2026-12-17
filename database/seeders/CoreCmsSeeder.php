<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class CoreCmsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([
            ['name' => 'Super Admin', 'slug' => 'super-admin', 'description' => 'Full administrative access.'],
            ['name' => 'Administrator', 'slug' => 'administrator', 'description' => 'Manage website content and permitted settings.'],
            ['name' => 'Editor', 'slug' => 'editor', 'description' => 'Manage and publish content.'],
            ['name' => 'Author', 'slug' => 'author', 'description' => 'Create and manage owned content.'],
        ] as $role) {
            Role::query()->updateOrCreate(['slug' => $role['slug']], $role);
        }

        $permissionGroups = [
            'Dashboard' => ['dashboard.view'],
            'Users' => ['users.manage'],
            'Pages' => ['pages.view', 'pages.create', 'pages.update', 'pages.delete', 'pages.publish'],
            'Media' => ['media.manage'],
            'Menus' => ['menus.manage'],
            'Settings' => ['settings.manage'],
            'Activity' => ['activity.view'],
            'Contact Inbox' => ['contacts.manage'],
        ];
        $modulePermissionGroups = [
            'posts' => [
                'Posts' => ['posts.view', 'posts.create', 'posts.update', 'posts.delete', 'posts.publish'],
                'Post Categories' => ['posts.categories.manage'],
                'Post Tags' => ['posts.tags.manage'],
                'Comments' => ['comments.manage'],
            ],
            'site_content' => [
                'Site Content' => ['site-content.manage'],
            ],
        ];

        foreach ($modulePermissionGroups as $module => $groups) {
            $modulePermissionSlugs = collect($groups)->flatten()->all();

            if (config("cms.modules.{$module}", false)) {
                $permissionGroups = [...$permissionGroups, ...$groups];

                continue;
            }

            Permission::query()->whereIn('slug', $modulePermissionSlugs)->get()->each(
                function (Permission $permission): void {
                    $permission->roles()->detach();
                    $permission->delete();
                },
            );
        }

        foreach ($permissionGroups as $group => $permissions) {
            foreach ($permissions as $slug) {
                Permission::query()->updateOrCreate(
                    ['slug' => $slug],
                    ['name' => str($slug)->replace('.', ' ')->title()->toString(), 'slug' => $slug, 'group' => $group],
                );
            }
        }

        Role::where('slug', 'administrator')->firstOrFail()->permissions()
            ->sync(Permission::where('slug', '!=', 'users.manage')->pluck('id'));

        Role::where('slug', 'editor')->firstOrFail()->permissions()->sync(
            Permission::whereIn('slug', [
                'dashboard.view', 'pages.view', 'pages.create', 'pages.update', 'pages.publish',
                'media.manage', 'menus.manage', 'activity.view',
                'posts.view', 'posts.create', 'posts.update', 'posts.delete', 'posts.publish',
                'posts.categories.manage', 'posts.tags.manage',
                'comments.manage',
                'contacts.manage',
                'site-content.manage',
            ])->pluck('id')
        );

        Role::where('slug', 'author')->firstOrFail()->permissions()->sync(
            Permission::whereIn('slug', [
                'dashboard.view', 'pages.view', 'pages.create', 'pages.update', 'media.manage',
                'posts.view', 'posts.create', 'posts.update',
            ])->pluck('id')
        );

        $email = config('cms.admin.email');
        $password = config('cms.admin.password');

        if (! $email || ! $password) {
            if (app()->environment('production')) {
                throw new \RuntimeException('CMS_ADMIN_EMAIL and CMS_ADMIN_PASSWORD must be configured before seeding production.');
            }

            $email = 'admin@corecms.test';
            $password = 'password';
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => config('cms.admin.name', 'CoreCMS Administrator'),
                'password' => Hash::make($password),
                'role_id' => Role::where('slug', 'super-admin')->value('id'),
                'active' => true,
            ],
        );
    }
}
