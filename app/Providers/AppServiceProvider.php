<?php

namespace App\Providers;

use App\Models\User;
use App\Rules\SafeUrl;
use App\Support\Sections\SectionRegistry;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(SectionRegistry::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $sections = app(SectionRegistry::class);
        $sections->register('hero', [
            'label' => 'Hero',
            'category' => 'Conversion',
            'defaultData' => [
                'title' => '',
                'description' => '',
                'buttonText' => '',
                'buttonUrl' => '',
                'imageId' => null,
            ],
            'validate' => fn (array $data) => is_string($data['title'] ?? null)
                && mb_strlen($data['title']) <= 200
                && (is_string($data['description'] ?? null) || ! isset($data['description']))
                && (is_string($data['buttonText'] ?? null) || ! isset($data['buttonText']))
                && (is_string($data['buttonUrl'] ?? null) || ! isset($data['buttonUrl']))
                && $this->isSafeSectionUrl($data['buttonUrl'] ?? null)
                && (is_int($data['imageId'] ?? null) || ! isset($data['imageId']) || $data['imageId'] === null),
        ]);
        $sections->register('rich-text', [
            'label' => 'Rich Text',
            'category' => 'Content',
            'defaultData' => ['heading' => '', 'content' => ''],
            'validate' => fn (array $data) => is_string($data['heading'] ?? null)
                && is_string($data['content'] ?? null)
                && mb_strlen($data['content']) <= 100000,
        ]);
        $sections->register('image-text', [
            'label' => 'Image and Text',
            'category' => 'Content',
            'defaultData' => ['heading' => '', 'content' => '', 'imageId' => null, 'reverse' => false],
            'validate' => fn (array $data) => is_string($data['heading'] ?? null)
                && is_string($data['content'] ?? null)
                && (is_int($data['imageId'] ?? null) || ! isset($data['imageId']) || $data['imageId'] === null),
        ]);
        $sections->register('feature-grid', [
            'label' => 'Feature Grid',
            'category' => 'Content',
            'defaultData' => ['heading' => '', 'items' => []],
            'validate' => fn (array $data) => is_string($data['heading'] ?? null)
                && is_array($data['items'] ?? null)
                && collect($data['items'])->every(fn ($item) => is_array($item)
                    && is_string($item['title'] ?? null)
                    && is_string($item['description'] ?? null)),
        ]);
        $sections->register('cta', [
            'label' => 'Call to Action',
            'category' => 'Conversion',
            'defaultData' => ['title' => '', 'description' => '', 'buttonText' => '', 'buttonUrl' => ''],
            'validate' => fn (array $data) => is_string($data['title'] ?? null)
                && is_string($data['description'] ?? null)
                && is_string($data['buttonText'] ?? null)
                && is_string($data['buttonUrl'] ?? null)
                && $this->isSafeSectionUrl($data['buttonUrl']),
        ]);

        Gate::before(function (User $user, string $ability): ?bool {
            if ($user->role?->slug === 'super-admin') {
                return true;
            }

            return null;
        });

        $permissions = [
            'dashboard.view',
            'users.manage',
            'pages.view',
            'pages.create',
            'pages.update',
            'pages.delete',
            'pages.publish',
            'media.manage',
            'menus.manage',
            'settings.manage',
            'activity.view',
            'contacts.manage',
        ];

        if (config('cms.modules.posts')) {
            $permissions = [
                ...$permissions,
                'posts.view',
                'posts.create',
                'posts.update',
                'posts.delete',
                'posts.publish',
                'posts.categories.manage',
                'posts.tags.manage',
                'comments.manage',
            ];
        }

        if (config('cms.modules.site_content')) {
            $permissions[] = 'site-content.manage';
        }

        foreach ($permissions as $permission) {
            Gate::define($permission, fn (User $user): bool => $user->canPermission($permission));
        }
    }

    private function isSafeSectionUrl(mixed $url): bool
    {
        return Validator::make(
            ['url' => $url],
            ['url' => ['nullable', 'string', 'max:2048', new SafeUrl]],
        )->passes();
    }
}
