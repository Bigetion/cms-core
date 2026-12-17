<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsPortalController extends Controller
{
    public function home(): Response
    {
        $stories = $this->publishedStories()
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(6)
            ->get()
            ->map(fn (Post $post): array => $this->present($post))
            ->values();

        return Inertia::render('Website/NewsPortal/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'leadStory' => $stories->first(),
            'latestStories' => $stories->skip(1)->values(),
            'categories' => $this->categories(),
        ]);
    }

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'category' => ['nullable', 'string', 'max:150'],
        ]);

        $stories = $this->publishedStories()
            ->when($filters['category'] ?? null, fn (Builder $query, string $slug) => $query->whereHas(
                'category',
                fn (Builder $categoryQuery) => $categoryQuery->where('slug', $slug),
            ))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Post $post): array => $this->present($post));

        return Inertia::render('Website/NewsPortal/Index', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'stories' => $stories,
            'categories' => $this->categories(),
            'filters' => ['category' => $filters['category'] ?? ''],
        ]);
    }

    public function show(string $slug): Response
    {
        $post = $this->publishedStories()
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/NewsPortal/Show', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'story' => $this->present($post, true),
        ]);
    }

    private function publishedStories(): Builder
    {
        return Post::query()
            ->published()
            ->with('category:id,name,slug');
    }

    /**
     * @return array<int, array{id: int, name: string, slug: string}>
     */
    private function categories(): array
    {
        return PostCategory::query()
            ->whereHas('posts', fn (Builder $query) => $query->published())
            ->orderBy('name')
            ->get(['id', 'name', 'slug'])
            ->map(fn (PostCategory $category): array => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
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
            'category' => $post->category ? [
                'name' => $post->category->name,
                'slug' => $post->category->slug,
            ] : null,
            'canonical_url' => route('public.news.show', $post->slug),
        ];
    }
}
