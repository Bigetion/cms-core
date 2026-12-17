<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\Setting;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class DrinkingWaterController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Website/DrinkingWater/Home', [
            'drinkingWater' => config('drinking_water'),
            'products' => array_slice(config('drinking_water.products'), 0, 4),
            'recentNews' => config('cms.modules.posts') ? $this->recentNews() : [],
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function products(): Response
    {
        return Inertia::render('Website/DrinkingWater/Products', [
            'drinkingWater' => config('drinking_water'),
            'products' => config('drinking_water.products'),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('Website/DrinkingWater/About', [
            'drinkingWater' => config('drinking_water'),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function gallery(): Response
    {
        return Inertia::render('Website/DrinkingWater/Gallery', [
            'drinkingWater' => config('drinking_water'),
            'products' => config('drinking_water.products'),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function quality(): Response
    {
        return Inertia::render('Website/DrinkingWater/Quality', [
            'drinkingWater' => config('drinking_water'),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function distribution(): Response
    {
        return Inertia::render('Website/DrinkingWater/Distribution', [
            'drinkingWater' => config('drinking_water'),
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function recentNews(): array
    {
        return Post::query()
            ->published()
            ->with('featuredMedia:id,disk,path,alt_text')
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(function (Post $post): array {
                $media = $post->featuredMedia;

                return [
                    'title' => $post->title,
                    'slug' => $post->slug,
                    'excerpt' => $post->excerpt,
                    'published_at' => $post->published_at?->toIso8601String(),
                    'featured_image' => $media ? [
                        'url' => Storage::disk($media->disk)->url($media->path),
                        'alt' => $media->alt_text ?: $post->title,
                    ] : null,
                ];
            })
            ->all();
    }
}
