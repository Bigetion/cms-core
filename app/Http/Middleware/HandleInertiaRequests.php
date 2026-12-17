<?php

namespace App\Http\Middleware;

use App\Models\Menu;
use App\Models\MenuItem;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'app' => [
                'name' => config('app.name'),
            ],
            'modules' => config('cms.modules', []),
            'auth' => [
                'user' => $request->user()?->loadMissing('role.permissions'),
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
            ],
            'publicNavigation' => fn () => $request->is('admin*')
                ? []
                : $this->publicNavigation(config('cms.modules', [])),
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function publicNavigation(array $modules): array
    {
        $menu = Menu::query()
            ->where('location', 'header')
            ->where('enabled', true)
            ->with([
                'items' => fn ($query) => $query
                    ->whereNull('parent_id')
                    ->where('enabled', true)
                    ->orderBy('sort_order'),
                'items.page',
                'items.children' => fn ($query) => $query
                    ->where('enabled', true)
                    ->orderBy('sort_order'),
                'items.children.page',
                'items.children.children' => fn ($query) => $query
                    ->where('enabled', true)
                    ->orderBy('sort_order'),
                'items.children.children.page',
            ])
            ->first();

        return $menu?->items
            ->map(fn (MenuItem $item) => $this->serializeMenuItem($item))
            ->filter()
            ->map(fn (array $item): ?array => $this->filterNavigationItem($item, $modules))
            ->filter()
            ->values()
            ->all() ?? [];
    }

    /**
     * @param  array<string, bool>  $modules
     * @param  array<string, mixed>  $item
     */
    private function filterNavigationItem(array $item, array $modules): ?array
    {
        $path = parse_url($item['href'], PHP_URL_PATH);
        $scheme = parse_url($item['href'], PHP_URL_SCHEME);
        $module = match (true) {
            $scheme !== null => null,
            is_string($path) && ($path === '/blog' || str_starts_with($path, '/blog/')) => 'posts',
            is_string($path) && config('cms.project_profile') === 'news_portal' && (
                $path === '/berita'
                || str_starts_with($path, '/berita/')
                || $path === '/rubrik'
                || str_starts_with($path, '/rubrik/')
            ) => 'posts',
            is_string($path) && config('cms.project_profile') === 'news_portal' && (
                $path === '/berita' || str_starts_with($path, '/berita/')
            ) => 'posts',
            is_string($path) && (
                in_array($path, ['/layanan', '/tim', '/testimoni', '/pengumuman', '/galeri'], true)
                || str_starts_with($path, '/layanan/')
                || str_starts_with($path, '/pengumuman/')
            ) => 'site_content',
            default => null,
        };

        if ($module !== null && ! ($modules[$module] ?? false)) {
            return null;
        }

        $item['children'] = collect($item['children'] ?? [])
            ->map(fn (array $child): ?array => $this->filterNavigationItem($child, $modules))
            ->filter()
            ->values()
            ->all();

        return $item;
    }

    /**
     * @return array<string, mixed>|null
     */
    private function serializeMenuItem(MenuItem $item, int $depth = 1): ?array
    {
        if ($item->link_type === 'page') {
            if (
                $item->page === null
                || $item->page->status !== 'published'
                || $item->page->published_at === null
                || $item->page->published_at->isFuture()
            ) {
                return null;
            }

            $href = $item->page->slug === 'home' ? '/' : '/'.$item->page->slug;
        } else {
            $href = $item->url;
            $scheme = is_string($href) ? parse_url($href, PHP_URL_SCHEME) : null;
            $isSafeRelativePath = is_string($href) && str_starts_with($href, '/') && ! str_starts_with($href, '//');

            if (! $isSafeRelativePath && ! in_array($scheme, ['http', 'https'], true)) {
                return null;
            }
        }

        if (! is_string($href) || $href === '') {
            return null;
        }

        return [
            'id' => $item->id,
            'label' => $item->label,
            'href' => $href,
            'open_in_new_tab' => $item->open_in_new_tab,
            'children' => $depth < 3
                ? $item->children
                    ->map(fn (MenuItem $child) => $this->serializeMenuItem($child, $depth + 1))
                    ->filter()
                    ->values()
                    ->all()
                : [],
        ];
    }
}
