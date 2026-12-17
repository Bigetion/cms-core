<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Setting;
use App\Models\SiteContent;
use App\Support\PagePresenter;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VillageController extends Controller
{
    public function home(): Response
    {
        $siteContentEnabled = config('cms.modules.site_content', false);

        return Inertia::render('Website/Village/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'services' => $siteContentEnabled ? $this->publishedContent('service', 3) : [],
            'announcements' => $siteContentEnabled ? $this->publishedContent('announcement', 4) : [],
            'team' => $siteContentEnabled ? $this->publishedContent('team_member', 4) : [],
            'gallery' => $siteContentEnabled ? $this->publishedContent('gallery', 6) : [],
            'stats' => [
                ['label' => 'Penduduk', 'value' => '4.862', 'detail' => 'Data contoh'],
                ['label' => 'Kepala keluarga', 'value' => '1.275', 'detail' => 'Data contoh'],
                ['label' => 'Dusun', 'value' => '6', 'detail' => 'Wilayah contoh'],
                ['label' => 'Luas wilayah', 'value' => '18,4 km²', 'detail' => 'Data contoh'],
            ],
            'profileUrl' => url('/profil-desa'),
        ]);
    }

    public function profile(Request $request, PagePresenter $presenter): Response
    {
        $page = Page::query()->published()->where('slug', 'profil-desa')->firstOrFail();

        return Inertia::render('Website/Village/Profile', [
            ...$presenter->present($page, $request->url()),
            'facts' => [
                ['label' => 'Status desa', 'value' => 'Desa berkembang'],
                ['label' => 'Jumlah dusun', 'value' => '6 dusun'],
                ['label' => 'Potensi utama', 'value' => 'Pertanian dan wisata'],
                ['label' => 'Zona layanan', 'value' => 'Kantor dan keliling'],
            ],
        ]);
    }

    public function governance(): Response
    {
        return Inertia::render('Website/Village/Governance', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'team' => $this->publishedContent('team_member', 12),
        ]);
    }

    public function potential(Request $request, PagePresenter $presenter): Response
    {
        $page = Page::query()->published()->where('slug', 'potensi-desa')->firstOrFail();

        return Inertia::render('Website/Village/Potential', [
            ...$presenter->present($page, $request->url()),
            'sectors' => [
                ['title' => 'Pertanian', 'description' => 'Padi, hortikultura, dan kebun rakyat.'],
                ['title' => 'Wisata', 'description' => 'Jalur alam, budaya, dan kegiatan komunitas.'],
                ['title' => 'UMKM', 'description' => 'Produk pangan, kerajinan, dan jasa lokal.'],
                ['title' => 'Energi', 'description' => 'Pilihan energi terbarukan untuk fasilitas umum.'],
            ],
        ]);
    }

    public function services(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        $items = $this->publishedCollection('service', $filters['search'] ?? null)
            ->paginate(6)
            ->withQueryString()
            ->through(fn (SiteContent $item): array => $this->presentSiteContent($item));

        return Inertia::render('Website/Village/Services', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'items' => $items,
            'filters' => ['search' => $filters['search'] ?? ''],
        ]);
    }

    public function service(string $slug): Response
    {
        $item = SiteContent::query()
            ->published()
            ->where('type', 'service')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/Village/ServiceDetail', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'item' => $this->presentSiteContent($item, true),
        ]);
    }

    public function announcements(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        $items = $this->publishedCollection('announcement', $filters['search'] ?? null)
            ->reorder()
            ->orderBy('event_at')
            ->paginate(6)
            ->withQueryString()
            ->through(fn (SiteContent $item): array => $this->presentSiteContent($item));

        return Inertia::render('Website/Village/Announcements', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'items' => $items,
            'filters' => ['search' => $filters['search'] ?? ''],
        ]);
    }

    public function announcement(string $slug): Response
    {
        $item = SiteContent::query()
            ->published()
            ->where('type', 'announcement')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/Village/AnnouncementDetail', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'item' => $this->presentSiteContent($item, true),
        ]);
    }

    public function information(): Response
    {
        $pages = Page::query()
            ->published()
            ->whereIn('slug', ['data-publik', 'anggaran-desa', 'laporan-tahunan', 'regulasi-desa'])
            ->orderBy('title')
            ->get(['title', 'slug', 'excerpt', 'published_at'])
            ->map(fn (Page $page): array => [
                'title' => $page->title,
                'slug' => $page->slug,
                'excerpt' => $page->excerpt,
                'published_at' => $page->published_at?->toIso8601String(),
            ]);

        return Inertia::render('Website/Village/Information', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'pages' => $pages,
        ]);
    }

    public function informationDetail(Request $request, PagePresenter $presenter, string $slug): Response
    {
        $page = Page::query()
            ->published()
            ->whereIn('slug', ['data-publik', 'anggaran-desa', 'laporan-tahunan', 'regulasi-desa'])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/Village/InformationDetail', [
            ...$presenter->present($page, $request->url()),
        ]);
    }

    public function gallery(): Response
    {
        return Inertia::render('Website/Village/Gallery', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'items' => $this->publishedContent('gallery', 12),
        ]);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function publishedContent(string $type, int $limit): array
    {
        return SiteContent::query()
            ->published()
            ->where('type', $type)
            ->orderBy('sort_order')
            ->orderByDesc('published_at')
            ->limit($limit)
            ->get()
            ->map(fn (SiteContent $item): array => $this->presentSiteContent($item))
            ->all();
    }

    private function publishedCollection(string $type, ?string $search): Builder
    {
        return SiteContent::query()
            ->published()
            ->where('type', $type)
            ->when($search, function (Builder $query, string $term): void {
                $query->where(function (Builder $query) use ($term): void {
                    $query->where('title', 'like', "%{$term}%")
                        ->orWhere('subtitle', 'like', "%{$term}%")
                        ->orWhere('excerpt', 'like', "%{$term}%");
                });
            })
            ->orderBy('sort_order')
            ->orderByDesc('published_at');
    }

    /**
     * @return array<string, mixed>
     */
    private function presentSiteContent(SiteContent $item, bool $includeBody = false): array
    {
        return [
            'id' => $item->id,
            'type' => $item->type,
            'title' => $item->title,
            'slug' => $item->slug,
            'subtitle' => $item->subtitle,
            'excerpt' => $item->excerpt,
            'body' => $includeBody ? $item->body : null,
            'action_label' => $item->action_label,
            'action_url' => $item->action_url,
            'event_at' => $item->event_at?->toIso8601String(),
            'published_at' => $item->published_at?->toIso8601String(),
        ];
    }
}
