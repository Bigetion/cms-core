<?php

namespace App\Support;

use App\Models\Media;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Support\Facades\Storage;

class PagePresenter
{
    /**
     * Build the public page props used for rendering and preview.
     *
     * @return array<string, mixed>
     */
    public function present(Page $page, string $canonicalUrl, bool $preview = false): array
    {
        $page->loadMissing(['featuredMedia', 'ogMedia']);
        $sectionMediaIds = collect($page->sections ?? [])
            ->map(fn (array $section): mixed => $section['data']['imageId'] ?? null)
            ->filter(fn (mixed $id): bool => filter_var($id, FILTER_VALIDATE_INT) !== false)
            ->unique()
            ->values();

        $sectionMedia = Media::query()
            ->whereKey($sectionMediaIds)
            ->where('mime_type', 'like', 'image/%')
            ->get(['id', 'disk', 'path', 'alt_text'])
            ->mapWithKeys(fn (Media $media): array => [
                $media->id => [
                    'url' => Storage::disk($media->disk)->url($media->path),
                    'alt' => $media->alt_text ?: $page->title,
                ],
            ]);

        $socialMedia = $page->ogMedia ?? $page->featuredMedia;

        return [
            'page' => [
                ...$page->only([
                    'title', 'slug', 'excerpt', 'content', 'sections',
                    'seo_title', 'seo_description', 'og_title', 'og_description',
                    'robots_index', 'robots_follow',
                ]),
                'canonical_url' => $page->canonical_url ?: $canonicalUrl,
                'og_image' => $socialMedia ? [
                    'url' => Storage::disk($socialMedia->disk)->url($socialMedia->path),
                    'alt' => $socialMedia->alt_text ?: $page->title,
                ] : null,
            ],
            'sectionMedia' => $sectionMedia,
            'settings' => Setting::query()->pluck('value', 'key'),
            'preview' => $preview,
        ];
    }
}
