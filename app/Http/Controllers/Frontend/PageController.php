<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Public\CctvController;
use App\Models\Page;
use App\Models\Setting;
use App\Support\PagePresenter;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(Request $request, PagePresenter $presenter): Response
    {
        $homepageSlug = Setting::query()->where('key', 'homepage_slug')->value('value') ?: 'home';
        $page = Page::query()->published()->where('slug', $homepageSlug)->first();

        if ($page === null && $homepageSlug === 'home' && config('cms.modules.cctv')) {
            return app(CctvController::class)();
        }

        abort_if($page === null, 404);

        return Inertia::render('Website/SentraGuard/ContentPage', $presenter->present(
            $page,
            $request->url(),
        ));
    }

    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request, PagePresenter $presenter, string $slug): Response
    {
        $page = Page::query()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();

        $homepageSlug = Setting::query()->where('key', 'homepage_slug')->value('value');
        $canonicalUrl = $slug === $homepageSlug ? url('/') : $request->url();

        return Inertia::render('Website/SentraGuard/ContentPage', $presenter->present($page, $canonicalUrl));
    }
}
