<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Setting;
use Illuminate\Database\Eloquent\Builder;
use Inertia\Inertia;
use Inertia\Response;

class BlogProfileController extends Controller
{
    public function home(): Response
    {
        $stories = Post::query()
            ->published()
            ->with('category:id,name,slug')
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(4)
            ->get()
            ->map(fn (Post $post): array => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'published_at' => $post->published_at?->toIso8601String(),
                'category' => $post->category ? [
                    'name' => $post->category->name,
                    'slug' => $post->category->slug,
                ] : null,
            ])
            ->values();

        $categories = PostCategory::query()
            ->whereHas('posts', fn (Builder $query) => $query->published())
            ->orderBy('name')
            ->get(['id', 'name', 'slug']);

        return Inertia::render('Website/BlogProfile/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'featuredStory' => $stories->first(),
            'latestStories' => $stories->skip(1)->values(),
            'categories' => $categories,
        ]);
    }
}
