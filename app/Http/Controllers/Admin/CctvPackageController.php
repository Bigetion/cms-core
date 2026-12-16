<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CctvCategory;
use App\Models\CctvPackage;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CctvPackageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/CctvPackages/Index', [
            'packages' => CctvPackage::query()
                ->with('category')
                ->orderByDesc('featured')
                ->orderBy('sort_order')
                ->paginate(20),
            'categories' => CctvCategory::query()->orderBy('sort_order')->get(['id', 'name']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $this->validatePackage($request);
        $data['slug'] = $this->uniqueSlug($data['slug'] ?: Str::slug($data['name']));
        CctvPackage::query()->create($data);

        return redirect()->route('admin.cctv-packages.index')->with('success', 'CCTV package created.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, CctvPackage $cctvPackage)
    {
        $data = $this->validatePackage($request);
        $data['slug'] = $this->uniqueSlug($data['slug'] ?: Str::slug($data['name']), $cctvPackage->id);
        $cctvPackage->update($data);

        return redirect()->route('admin.cctv-packages.index')->with('success', 'CCTV package updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CctvPackage $cctvPackage)
    {
        $cctvPackage->delete();

        return redirect()->route('admin.cctv-packages.index')->with('success', 'CCTV package deleted.');
    }

    private function validatePackage(Request $request): array
    {
        $data = $request->validate([
            'category_id' => ['nullable', 'integer', 'exists:cctv_categories,id'],
            'name' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:200'],
            'tagline' => ['nullable', 'string', 'max:200'],
            'description' => ['nullable', 'string', 'max:3000'],
            'camera_count' => ['nullable', 'integer', 'min:1', 'max:128'],
            'camera_type' => ['nullable', 'string', 'max:200'],
            'recorder_type' => ['nullable', 'string', 'max:200'],
            'storage' => ['nullable', 'string', 'max:200'],
            'installation_included' => ['required', 'boolean'],
            'remote_view_included' => ['required', 'boolean'],
            'inclusions' => ['nullable', 'array'],
            'base_price' => ['nullable', 'numeric', 'min:0'],
            'promotional_price' => ['nullable', 'numeric', 'min:0'],
            'promotion_starts_at' => ['nullable', 'date'],
            'promotion_ends_at' => ['nullable', 'date', 'after_or_equal:promotion_starts_at'],
            'price_display_mode' => ['required', Rule::in(['exact', 'starting', 'quote'])],
            'featured' => ['required', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'status' => ['required', Rule::in(['draft', 'published', 'archived'])],
            'seo_title' => ['nullable', 'string', 'max:200'],
            'seo_description' => ['nullable', 'string', 'max:300'],
        ]);

        if ($data['base_price'] !== null && $data['promotional_price'] !== null && (float) $data['promotional_price'] > (float) $data['base_price']) {
            throw \Illuminate\Validation\ValidationException::withMessages([
                'promotional_price' => 'Promotional price cannot be greater than base price.',
            ]);
        }

        $data['inclusions'] = is_array($data['inclusions']) ? array_values(array_filter($data['inclusions'])) : [];

        return $data;
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = Str::slug($slug);
        $candidate = $base;
        $counter = 2;

        while (CctvPackage::query()
            ->where('slug', $candidate)
            ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
            ->exists()) {
            $candidate = $base.'-'.$counter;
            $counter++;
        }

        return $candidate;
    }
}
