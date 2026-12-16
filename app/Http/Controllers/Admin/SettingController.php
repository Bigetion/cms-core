<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response|RedirectResponse
    {
        if ($request->isMethod('get')) {
            $settings = Setting::query()->pluck('value', 'key');

            return Inertia::render('Admin/Settings/Index', [
                'settings' => $settings,
                'homepages' => Page::query()
                    ->published()
                    ->orderBy('title')
                    ->get(['slug', 'title']),
            ]);
        }

        $data = $request->validate([
            'website_name' => ['required', 'string', 'max:200'],
            'website_description' => ['nullable', 'string', 'max:500'],
            'contact_email' => ['nullable', 'email', 'max:255'],
            'contact_phone' => ['nullable', 'string', 'max:50'],
            'address' => ['nullable', 'string', 'max:500'],
            'whatsapp_number' => ['nullable', 'regex:/^\+?[0-9]{8,20}$/'],
            'homepage_slug' => [
                'required',
                'string',
                'max:200',
                function (string $attribute, mixed $value, \Closure $fail): void {
                    $isPublishedPage = Page::query()->published()->where('slug', $value)->exists();
                    $isBuiltInHomepage = $value === 'home' && config('cms.modules.cctv');

                    if (! $isPublishedPage && ! $isBuiltInHomepage) {
                        $fail('Choose a published page or an available built-in homepage.');
                    }
                },
            ],
            'search_engine_indexing' => ['required', 'boolean'],
            'brand_primary' => ['nullable', 'string', 'max:20'],
            'brand_accent' => ['nullable', 'string', 'max:20'],
        ]);

        foreach ($data as $key => $value) {
            Setting::query()->updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return redirect()->route('admin.settings')->with('success', 'Settings saved.');
    }
}
