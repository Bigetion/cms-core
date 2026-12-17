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

class CompanyProfileController extends Controller
{
    public function home(): Response
    {
        $siteContentEnabled = config('cms.modules.site_content', false);

        return Inertia::render('Website/CompanyProfile/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'services' => $siteContentEnabled ? $this->publishedContent('service', 3) : [],
            'projects' => $siteContentEnabled ? $this->publishedContent('gallery', 3) : [],
            'team' => $siteContentEnabled ? $this->publishedContent('team_member', 4) : [],
            'testimonials' => $siteContentEnabled ? $this->publishedContent('testimonial', 3) : [],
            'stats' => [
                ['value' => '12+', 'label' => 'Tahun pengalaman'],
                ['value' => '38', 'label' => 'Proyek contoh'],
                ['value' => '96%', 'label' => 'Target kepuasan'],
                ['value' => '5', 'label' => 'Wilayah layanan'],
            ],
        ]);
    }

    public function about(Request $request, PagePresenter $presenter): Response
    {
        $page = Page::query()->published()->where('slug', 'tentang')->firstOrFail();

        return Inertia::render('Website/CompanyProfile/About', [
            ...$presenter->present($page, $request->url()),
            'values' => [
                ['title' => 'Keputusan berbasis data', 'description' => 'Setiap rekomendasi dimulai dari asesmen kebutuhan dan kondisi lokasi.'],
                ['title' => 'Rencana yang dapat dijalankan', 'description' => 'Tahapan, keluaran, dan tanggung jawab dijelaskan sejak awal.'],
                ['title' => 'Keberlanjutan', 'description' => 'Solusi dipilih untuk mendukung operasi jangka panjang dan pertumbuhan.'],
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

        return Inertia::render('Website/CompanyProfile/Services', [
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

        return Inertia::render('Website/CompanyProfile/ServiceDetail', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'item' => $this->presentSiteContent($item, true),
        ]);
    }

    public function projects(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        $items = $this->publishedCollection('gallery', $filters['search'] ?? null)
            ->paginate(6)
            ->withQueryString()
            ->through(fn (SiteContent $item): array => $this->presentSiteContent($item));

        return Inertia::render('Website/CompanyProfile/Projects', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'items' => $items,
            'filters' => ['search' => $filters['search'] ?? ''],
        ]);
    }

    public function project(string $slug): Response
    {
        $item = SiteContent::query()
            ->published()
            ->where('type', 'gallery')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Website/CompanyProfile/ProjectDetail', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'item' => $this->presentSiteContent($item, true),
        ]);
    }

    public function team(): Response
    {
        return Inertia::render('Website/CompanyProfile/Team', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'team' => $this->publishedContent('team_member', 12),
        ]);
    }

    public function testimonials(): Response
    {
        return Inertia::render('Website/CompanyProfile/Testimonials', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'testimonials' => $this->publishedContent('testimonial', 12),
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
            'rating' => $item->rating,
            'published_at' => $item->published_at?->toIso8601String(),
        ];
    }
}
