<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\SiteContent;
use Inertia\Inertia;
use Inertia\Response;

class CompanyProfileController extends Controller
{
    public function home(): Response
    {
        $services = SiteContent::query()
            ->published()
            ->where('type', 'service')
            ->orderBy('sort_order')
            ->limit(3)
            ->get(['id', 'title', 'subtitle', 'excerpt', 'slug'])
            ->map(fn (SiteContent $service): array => [
                'id' => $service->id,
                'title' => $service->title,
                'subtitle' => $service->subtitle,
                'excerpt' => $service->excerpt,
                'slug' => $service->slug,
            ]);

        return Inertia::render('Website/CompanyProfile/Home', [
            'settings' => Setting::query()->pluck('value', 'key'),
            'services' => $services,
        ]);
    }
}
