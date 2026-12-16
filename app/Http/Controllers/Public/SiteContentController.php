<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\SiteContent;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteContentController extends Controller
{
    public function services(): Response
    {
        return $this->collection('service', [
            'title' => 'Informasi Narmada',
            'eyebrow' => 'Informasi produk',
            'description' => 'Lihat informasi dan pembaruan Narmada yang dipublikasikan melalui situs ini.',
            'empty' => 'Belum ada informasi yang dipublikasikan.',
        ]);
    }

    public function team(): Response
    {
        return $this->collection('team_member', [
            'title' => 'Tim Narmada',
            'eyebrow' => 'Informasi perusahaan',
            'description' => 'Informasi tim akan ditampilkan di sini jika dipublikasikan.',
            'empty' => 'Belum ada profil yang dipublikasikan.',
        ]);
    }

    public function testimonials(): Response
    {
        return $this->collection('testimonial', [
            'title' => 'Cerita Narmada',
            'eyebrow' => 'Cerita dan pengalaman',
            'description' => 'Cerita yang dipublikasikan melalui kanal Narmada.',
            'empty' => 'Belum ada testimoni yang dipublikasikan.',
        ]);
    }

    public function announcements(): Response
    {
        return $this->collection('announcement', [
            'title' => 'Pengumuman Narmada',
            'eyebrow' => 'Informasi terkini',
            'description' => 'Ikuti pengumuman yang dipublikasikan melalui situs Narmada.',
            'empty' => 'Belum ada pengumuman yang dipublikasikan.',
        ]);
    }

    public function gallery(): Response
    {
        return $this->collection('gallery', [
            'title' => 'Galeri Produk Narmada',
            'eyebrow' => 'Pilihan kemasan',
            'description' => 'Lihat pilihan kemasan produk Narmada.',
            'empty' => 'Belum ada dokumentasi yang dipublikasikan.',
        ]);
    }

    public function showService(string $slug): Response
    {
        return $this->show('service', $slug, '/layanan', 'Informasi Narmada');
    }

    public function showAnnouncement(string $slug): Response
    {
        return $this->show('announcement', $slug, '/pengumuman', 'Pengumuman');
    }

    /**
     * @param  array{title: string, eyebrow: string, description: string, empty: string}  $collection
     */
    private function collection(string $type, array $collection): Response
    {
        $items = SiteContent::query()
            ->published()
            ->where('type', $type)
            ->with('featuredMedia:id,disk,path,alt_text')
            ->orderBy('sort_order')
            ->orderByDesc('published_at')
            ->paginate(12)
            ->through(fn (SiteContent $item): array => $this->present($item));

        return Inertia::render('Website/SentraGuard/SiteContent/Index', [
            'collection' => $collection,
            'items' => $items,
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    private function show(string $type, string $slug, string $backUrl, string $typeLabel): Response
    {
        $item = SiteContent::query()
            ->published()
            ->where('type', $type)
            ->where('slug', $slug)
            ->with('featuredMedia:id,disk,path,alt_text')
            ->firstOrFail();

        return Inertia::render('Website/SentraGuard/SiteContent/Show', [
            'item' => $this->present($item, true),
            'backUrl' => $backUrl,
            'typeLabel' => $typeLabel,
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function present(SiteContent $item, bool $includeBody = false): array
    {
        $media = $item->featuredMedia;
        $detailUrl = match ($item->type) {
            'service' => '/layanan/'.$item->slug,
            'announcement' => '/pengumuman/'.$item->slug,
            default => null,
        };

        return [
            'id' => $item->id,
            'type' => $item->type,
            'title' => $item->title,
            'slug' => $item->slug,
            'subtitle' => $item->subtitle,
            'excerpt' => $item->excerpt,
            'body' => $includeBody ? $item->body : null,
            'featured_image' => $media ? [
                'url' => Storage::disk($media->disk)->url($media->path),
                'alt' => $media->alt_text ?: $item->title,
            ] : null,
            'action_label' => $item->action_label,
            'action_url' => $item->action_url,
            'detail_url' => $detailUrl,
            'event_at' => $item->event_at?->toIso8601String(),
            'rating' => $item->rating,
            'published_at' => $item->published_at?->toIso8601String(),
        ];
    }
}
