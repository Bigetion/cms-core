<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\CctvPackage;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CctvController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(): Response
    {
        $packages = CctvPackage::query()
            ->published()
            ->with('category')
            ->orderByDesc('featured')
            ->orderBy('sort_order')
            ->get()
            ->map(fn (CctvPackage $package) => [
                'id' => $package->id,
                'name' => $package->name,
                'slug' => $package->slug,
                'tagline' => $package->tagline,
                'description' => $package->description,
                'camera_count' => $package->camera_count,
                'camera_type' => $package->camera_type,
                'recorder_type' => $package->recorder_type,
                'storage' => $package->storage,
                'installation_included' => $package->installation_included,
                'remote_view_included' => $package->remote_view_included,
                'inclusions' => $package->inclusions,
                'base_price' => $package->base_price,
                'promotional_price' => $package->activePromotionPrice(),
                'price_display_mode' => $package->price_display_mode,
                'featured' => $package->featured,
                'category' => $package->category?->name,
            ]);

        $settings = Setting::query()->pluck('value', 'key');

        return Inertia::render('Website/SentraGuard/Home', [
            'packages' => $packages,
            'settings' => $settings,
        ]);
    }

    public function listing(): Response
    {
        $settings = Setting::query()->pluck('value', 'key');
        $packages = CctvPackage::query()
            ->published()
            ->with('category')
            ->orderByDesc('featured')
            ->orderBy('sort_order')
            ->get()
            ->map(fn (CctvPackage $package) => $this->serializePackage($package));

        return Inertia::render('Website/SentraGuard/Packages', [
            'packages' => $packages,
            'settings' => $settings,
        ]);
    }

    public function detail(string $slug): Response
    {
        $package = CctvPackage::query()
            ->published()
            ->with('category')
            ->where('slug', $slug)
            ->firstOrFail();

        $settings = Setting::query()->pluck('value', 'key');

        return Inertia::render('Website/SentraGuard/PackageDetail', [
            'package' => $this->serializePackage($package),
            'settings' => $settings,
        ]);
    }

    private function serializePackage(CctvPackage $package): array
    {
        return [
            'id' => $package->id,
            'name' => $package->name,
            'slug' => $package->slug,
            'tagline' => $package->tagline,
            'description' => $package->description,
            'camera_count' => $package->camera_count,
            'camera_type' => $package->camera_type,
            'recorder_type' => $package->recorder_type,
            'storage' => $package->storage,
            'installation_included' => $package->installation_included,
            'remote_view_included' => $package->remote_view_included,
            'inclusions' => $package->inclusions,
            'base_price' => $package->base_price,
            'promotional_price' => $package->activePromotionPrice(),
            'price_display_mode' => $package->price_display_mode,
            'featured' => $package->featured,
            'category' => $package->category?->name,
            'seo_title' => $package->seo_title,
            'seo_description' => $package->seo_description,
        ];
    }
}
