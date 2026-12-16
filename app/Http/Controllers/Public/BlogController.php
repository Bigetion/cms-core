<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use App\Models\Tag;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'string', 'max:150'],
            'tag' => ['nullable', 'string', 'max:150'],
        ]);

        $posts = Post::query()
            ->published()
            ->with([
                'category:id,name,slug',
                'tags:id,name,slug',
                'featuredMedia:id,disk,path,alt_text',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, fn ($query, string $slug) => $query->whereHas(
                'category',
                fn ($categoryQuery) => $categoryQuery->where('slug', $slug),
            ))
            ->when($filters['tag'] ?? null, fn ($query, string $slug) => $query->whereHas(
                'tags',
                fn ($tagQuery) => $tagQuery->where('slug', $slug),
            ))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Post $post): array => $this->present($post));

        return Inertia::render('Website/SentraGuard/Blog/Index', [
            'posts' => $posts,
            'categories' => PostCategory::query()
                ->whereHas('posts', fn ($query) => $query->published())
                ->orderBy('name')
                ->get(['id', 'name', 'slug']),
            'tags' => Tag::query()
                ->whereHas('posts', fn ($query) => $query->published())
                ->orderBy('name')
                ->get(['id', 'name', 'slug']),
            'filters' => [
                'search' => $filters['search'] ?? '',
                'category' => $filters['category'] ?? '',
                'tag' => $filters['tag'] ?? '',
            ],
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function show(string $slug): Response
    {
        $post = Post::query()
            ->published()
            ->with([
                'category:id,name,slug',
                'tags:id,name,slug',
                'featuredMedia:id,disk,path,alt_text',
            ])
            ->withCount(['comments as approved_comments_count' => fn ($query) => $query->approved()])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/SentraGuard/Blog/Show', [
            'post' => $this->present($post, true),
            'comments' => $post->comments()
                ->approved()
                ->latest()
                ->limit(50)
                ->get(['id', 'author_name', 'content', 'created_at'])
                ->reverse()
                ->values(),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function present(Post $post, bool $includeContent = false): array
    {
        $media = $post->featuredMedia;

        return [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt,
            'content' => $includeContent ? $post->content : null,
            'published_at' => $post->published_at?->toIso8601String(),
            'seo_title' => $post->seo_title,
            'seo_description' => $post->seo_description,
            'canonical_url' => $post->canonical_url ?: route('public.blog.show', $post->slug),
            'robots_index' => $post->robots_index,
            'robots_follow' => $post->robots_follow,
            'comments_enabled' => $post->comments_enabled,
            'approved_comments_count' => $post->approved_comments_count ?? 0,
            'category' => $post->category ? [
                'name' => $post->category->name,
                'slug' => $post->category->slug,
            ] : null,
            'tags' => $post->tags->map(fn (Tag $tag): array => [
                'name' => $tag->name,
                'slug' => $tag->slug,
            ]),
            'featured_image' => $media ? [
                'url' => Storage::disk($media->disk)->url($media->path),
                'alt' => $media->alt_text ?: $post->title,
            ] : null,
        ];
    }
}
