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
            'title' => 'Layanan dan Program',
            'eyebrow' => 'Yang kami tawarkan',
            'description' => 'Temukan layanan, program, dan solusi yang dapat disesuaikan dengan kebutuhan Anda.',
            'empty' => 'Belum ada layanan yang dipublikasikan.',
        ]);
    }

    public function team(): Response
    {
        return $this->collection('team_member', [
            'title' => 'Tim dan Tenaga Pengajar',
            'eyebrow' => 'Orang-orang di balik layanan',
            'description' => 'Kenali tim, staf, dan tenaga pengajar yang mendukung komunitas kami.',
            'empty' => 'Profil tim belum tersedia.',
        ]);
    }

    public function testimonials(): Response
    {
        return $this->collection('testimonial', [
            'title' => 'Cerita dari Komunitas',
            'eyebrow' => 'Pengalaman mereka',
            'description' => 'Cerita dan pengalaman dari pelanggan, orang tua, siswa, dan komunitas.',
            'empty' => 'Belum ada testimoni yang dipublikasikan.',
        ]);
    }

    public function announcements(): Response
    {
        return $this->collection('announcement', [
            'title' => 'Pengumuman dan Kabar Terbaru',
            'eyebrow' => 'Informasi terkini',
            'description' => 'Ikuti informasi penting, agenda, dan kabar terbaru dari organisasi kami.',
            'empty' => 'Belum ada pengumuman yang dipublikasikan.',
        ]);
    }

    public function gallery(): Response
    {
        return $this->collection('gallery', [
            'title' => 'Galeri',
            'eyebrow' => 'Momen dan dokumentasi',
            'description' => 'Jelajahi dokumentasi kegiatan, layanan, fasilitas, dan momen penting.',
            'empty' => 'Galeri belum memiliki dokumentasi.',
        ]);
    }

    public function showService(string $slug): Response
    {
        return $this->show('service', $slug, '/layanan', 'Layanan dan Program');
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
