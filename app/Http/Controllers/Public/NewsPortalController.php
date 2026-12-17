<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use App\Models\Tag;
use App\Support\PagePresenter;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsPortalController extends Controller
{
    public function home(): Response
    {
        $stories = config('cms.modules.posts', false)
            ? $this->publishedStories()
                ->orderByDesc('published_at')
                ->orderByDesc('id')
                ->limit(8)
                ->get()
                ->map(fn (Post $post): array => $this->present($post))
                ->values()
            : collect();

        $popularStories = config('cms.modules.posts', false)
            ? $this->publishedStories()
                ->orderByDesc('id')
                ->limit(5)
                ->get()
                ->map(fn (Post $post): array => $this->present($post))
                ->values()
            : collect();

        return Inertia::render('Website/NewsPortal/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'leadStory' => $stories->first(),
            'latestStories' => $stories->skip(1)->take(6)->values(),
            'popularStories' => $popularStories,
            'categories' => config('cms.modules.posts', false) ? $this->categories() : [],
            'tags' => config('cms.modules.posts', false) ? $this->tags() : [],
            'stats' => [
                ['value' => '5', 'label' => 'Rubrik'],
                ['value' => '12+', 'label' => 'Cerita contoh'],
                ['value' => '7', 'label' => 'Topik'],
                ['value' => '1', 'label' => 'Redaksi fiktif'],
            ],
        ]);
    }

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:150'],
            'tag' => ['nullable', 'string', 'max:150'],
            'sort' => ['nullable', 'in:latest,oldest,popular'],
        ]);

        $stories = $this->publishedStories()
            ->when($filters['search'] ?? null, function (Builder $query, string $search): void {
                $query->where(function (Builder $query) use ($search): void {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, fn (Builder $query, string $slug) => $query->whereHas(
                'category',
                fn (Builder $categoryQuery) => $categoryQuery->where('slug', $slug),
            ))
            ->when($filters['tag'] ?? null, fn (Builder $query, string $slug) => $query->whereHas(
                'tags',
                fn (Builder $tagQuery) => $tagQuery->where('slug', $slug),
            ))
            ->tap(function (Builder $query) use ($filters): void {
                match ($filters['sort'] ?? 'latest') {
                    'oldest' => $query->orderBy('published_at')->orderBy('id'),
                    'popular' => $query->orderByDesc('id'),
                    default => $query->orderByDesc('published_at')->orderByDesc('id'),
                };
            })
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Post $post): array => $this->present($post));

        return Inertia::render('Website/NewsPortal/Index', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'stories' => $stories,
            'categories' => $this->categories(),
            'tags' => $this->tags(),
            'filters' => [
                'search' => $filters['search'] ?? '',
                'category' => $filters['category'] ?? '',
                'tag' => $filters['tag'] ?? '',
                'sort' => $filters['sort'] ?? 'latest',
            ],
        ]);
    }

    public function category(Request $request, string $slug): Response
    {
        $request->merge(['category' => $slug]);

        return $this->index($request);
    }

    public function show(string $slug): Response
    {
        $post = $this->publishedStories()
            ->where('slug', $slug)
            ->firstOrFail();

        $relatedStories = $this->publishedStories()
            ->whereKeyNot($post->id)
            ->when($post->category_id, fn (Builder $query, int $categoryId) => $query->where('category_id', $categoryId))
            ->orderByDesc('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Post $post): array => $this->present($post))
            ->values();

        return Inertia::render('Website/NewsPortal/Show', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'story' => $this->present($post, true),
            'relatedStories' => $relatedStories,
        ]);
    }

    public function about(Request $request, PagePresenter $presenter): Response
    {
        $page = Page::query()->published()->where('slug', 'tentang-redaksi')->firstOrFail();

        return Inertia::render('Website/NewsPortal/About', [
            ...$presenter->present($page, $request->url()),
        ]);
    }

    private function publishedStories(): Builder
    {
        return Post::query()
            ->published()
            ->with(['category:id,name,slug', 'tags:id,name,slug']);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function categories(): array
    {
        return PostCategory::query()
            ->whereHas('posts', fn (Builder $query) => $query->published())
            ->withCount(['posts as published_posts_count' => fn (Builder $query) => $query->published()])
            ->orderBy('name')
            ->get(['id', 'name', 'slug'])
            ->map(fn (PostCategory $category): array => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'published_posts_count' => (int) $category->published_posts_count,
            ])
            ->all();
    }

    /**
     * @return array<int, array{id: int, name: string, slug: string}>
     */
    private function tags(): array
    {
        return Tag::query()
            ->whereHas('posts', fn (Builder $query) => $query->published())
            ->orderBy('name')
            ->get(['id', 'name', 'slug'])
            ->map(fn (Tag $tag): array => [
                'id' => $tag->id,
                'name' => $tag->name,
                'slug' => $tag->slug,
            ])
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function present(Post $post, bool $includeContent = false): array
    {
        return [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt,
            'content' => $includeContent ? $post->content : null,
            'published_at' => $post->published_at?->toIso8601String(),
            'reading_time' => max(1, (int) ceil(str_word_count(strip_tags($post->content)) / 220)),
            'category' => $post->category ? [
                'name' => $post->category->name,
                'slug' => $post->category->slug,
            ] : null,
            'tags' => $post->tags->map(fn (Tag $tag): array => [
                'name' => $tag->name,
                'slug' => $tag->slug,
            ]),
            'canonical_url' => route('public.news.show', $post->slug),
        ];
    }
}
