<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\SiteContent;
use Inertia\Inertia;
use Inertia\Response;

class VillageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Website/Village/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'services' => $this->publishedContent('service'),
            'announcements' => $this->publishedContent('announcement'),
        ]);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function publishedContent(string $type): array
    {
        return SiteContent::query()
            ->published()
            ->where('type', $type)
            ->orderBy('sort_order')
            ->orderByDesc('published_at')
            ->limit(3)
            ->get(['id', 'title', 'slug', 'subtitle', 'excerpt', 'event_at', 'published_at'])
            ->map(fn (SiteContent $item): array => [
                'id' => $item->id,
                'title' => $item->title,
                'slug' => $item->slug,
                'subtitle' => $item->subtitle,
                'excerpt' => $item->excerpt,
                'event_at' => $item->event_at?->toIso8601String(),
                'published_at' => $item->published_at?->toIso8601String(),
            ])
            ->all();
    }
}
