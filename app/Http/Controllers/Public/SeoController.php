<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Post;
use App\Models\Setting;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap(): Response
    {
        $homepageSlug = Setting::query()->where('key', 'homepage_slug')->value('value') ?: 'home';
        $indexingEnabled = $this->indexingEnabled();
        $homepage = $indexingEnabled
            ? Page::query()->published()->where('slug', $homepageSlug)->first(['robots_index', 'updated_at'])
            : null;
        $urls = [];
        $homepageIsIndexable = $homepage?->robots_index
            ?? ($homepageSlug === 'home' && config('cms.project_profile') === 'drinking_water');

        if ($indexingEnabled && $homepageIsIndexable) {
            $urls[] = [
                'loc' => url('/'),
                'lastmod' => $homepage?->updated_at?->toAtomString() ?? now()->toAtomString(),
            ];
        }

        if ($indexingEnabled) {
            foreach (Page::query()
                ->published()
                ->where('robots_index', true)
                ->when($homepageSlug, fn ($query) => $query->where('slug', '!=', $homepageSlug))
                ->get(['slug', 'canonical_url', 'updated_at']) as $page) {
                $urls[] = [
                    'loc' => $page->canonical_url ?: url('/'.$page->slug),
                    'lastmod' => $page->updated_at->toAtomString(),
                ];
            }
        }

        if ($indexingEnabled && config('cms.modules.posts')) {
            foreach (Post::query()
                ->published()
                ->where('robots_index', true)
                ->get(['slug', 'canonical_url', 'updated_at']) as $post) {
                $urls[] = [
                    'loc' => $post->canonical_url ?: route('public.blog.show', $post->slug),
                    'lastmod' => $post->updated_at->toAtomString(),
                ];
            }
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        foreach ($urls as $url) {
            $xml .= '<url><loc>'.$this->escapeXml($url['loc']).'</loc>';
            $xml .= '<lastmod>'.$this->escapeXml($url['lastmod']).'</lastmod></url>';
        }

        $xml .= '</urlset>';

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): Response
    {
        $content = "User-agent: *\n";
        $content .= $this->indexingEnabled()
            ? "Allow: /\nDisallow: /admin/\nDisallow: /login\nDisallow: /forgot-password\nDisallow: /reset-password/\nSitemap: ".url('/sitemap.xml')."\n"
            : "Disallow: /\n";

        return response($content, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }

    private function escapeXml(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }

    private function indexingEnabled(): bool
    {
        return filter_var(
            Setting::query()->where('key', 'search_engine_indexing')->value('value') ?? true,
            FILTER_VALIDATE_BOOLEAN,
        );
    }
}
