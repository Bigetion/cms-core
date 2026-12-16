<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\SiteContent;
use App\Rules\SafeUrl;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SiteContentController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'type' => ['nullable', Rule::in(array_keys(SiteContent::TYPES))],
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::in(['draft', 'published', 'archived'])],
        ]);

        $items = SiteContent::query()
            ->with('featuredMedia:id,disk,path,alt_text')
            ->when($filters['type'] ?? null, fn ($query, string $type) => $query->where('type', $type))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->orderBy('sort_order')
            ->orderByDesc('updated_at')
            ->paginate(12)
            ->withQueryString()
            ->through(fn (SiteContent $item): array => $this->present($item));

        return Inertia::render('Admin/SiteContent/Index', [
            'items' => $items,
            'types' => SiteContent::TYPES,
            'filters' => [
                'type' => $filters['type'] ?? '',
                'search' => $filters['search'] ?? '',
                'status' => $filters['status'] ?? '',
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/SiteContent/Editor', [
            'item' => null,
            'types' => SiteContent::TYPES,
            'media' => $this->mediaOptions(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->normalizeContent($this->validatedContent($request));
        $data['slug'] = $this->uniqueSlug($data['type'], $data['slug'] ?: $data['title']);
        $data['published_at'] = $data['status'] === 'published'
            ? ($data['published_at'] ?? now())
            : ($data['published_at'] ?? null);
        $data['created_by'] = $request->user()->id;
        $data['updated_by'] = $request->user()->id;

        $siteContent = SiteContent::query()->create($data);

        return redirect()->route('admin.site-content.edit', $siteContent)->with('success', 'Website content created.');
    }

    public function edit(SiteContent $siteContent): Response
    {
        return Inertia::render('Admin/SiteContent/Editor', [
            'item' => $this->present($siteContent),
            'types' => SiteContent::TYPES,
            'media' => $this->mediaOptions(),
        ]);
    }

    public function update(Request $request, SiteContent $siteContent): RedirectResponse
    {
        $data = $this->normalizeContent($this->validatedContent($request, $siteContent));
        $data['slug'] = $this->uniqueSlug($data['type'], $data['slug'] ?: $data['title'], $siteContent);
        $data['published_at'] = $data['status'] === 'published'
            ? ($data['published_at'] ?? now())
            : ($data['published_at'] ?? null);
        $data['updated_by'] = $request->user()->id;

        $siteContent->update($data);

        return redirect()->route('admin.site-content.edit', $siteContent)->with('success', 'Website content updated.');
    }

    public function destroy(SiteContent $siteContent): RedirectResponse
    {
        $siteContent->delete();

        return back()->with('success', 'Website content moved to trash.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validatedContent(Request $request, ?SiteContent $siteContent = null): array
    {
        $slugRule = Rule::unique('site_contents', 'slug')
            ->where('type', $request->input('type'));

        if ($siteContent !== null) {
            $slugRule->ignore($siteContent->id);
        }

        return $request->validate([
            'type' => ['required', Rule::in(array_keys(SiteContent::TYPES))],
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['nullable', 'string', 'max:180', 'alpha_dash', $slugRule],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'body' => ['nullable', 'string', 'max:20000'],
            'featured_media_id' => [
                'nullable',
                'integer',
                'required_if:type,gallery',
                Rule::exists('media', 'id')->where(
                    fn ($query) => $query->where('mime_type', 'like', 'image/%')->whereNull('deleted_at'),
                ),
            ],
            'action_label' => ['exclude_unless:type,service', 'nullable', 'string', 'max:100'],
            'action_url' => ['exclude_unless:type,service', 'nullable', 'string', 'max:2048', new SafeUrl],
            'event_at' => ['exclude_unless:type,announcement', 'nullable', 'date'],
            'rating' => ['exclude_unless:type,testimonial', 'nullable', 'integer', 'between:1,5'],
            'sort_order' => ['required', 'integer', 'between:0,1000000'],
            'status' => ['required', Rule::in(['draft', 'published', 'archived'])],
            'published_at' => ['nullable', 'date'],
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function normalizeContent(array $data): array
    {
        if ($data['type'] !== 'service') {
            $data['action_label'] = null;
            $data['action_url'] = null;
        }

        if ($data['type'] !== 'announcement') {
            $data['event_at'] = null;
        }

        if ($data['type'] !== 'testimonial') {
            $data['rating'] = null;
        }

        return $data;
    }

    private function uniqueSlug(string $type, string $value, ?SiteContent $siteContent = null): string
    {
        $baseSlug = Str::slug($value) ?: 'content';
        $slug = $baseSlug;
        $suffix = 2;

        while (SiteContent::withTrashed()
            ->where('type', $type)
            ->where('slug', $slug)
            ->when($siteContent !== null, fn ($query) => $query->where('id', '!=', $siteContent->id))
            ->exists()) {
            $slug = $baseSlug.'-'.$suffix;
            $suffix++;
        }

        return $slug;
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function mediaOptions(): array
    {
        return Media::query()
            ->where('mime_type', 'like', 'image/%')
            ->whereNull('deleted_at')
            ->latest()
            ->get(['id', 'disk', 'path', 'alt_text', 'caption'])
            ->map(fn (Media $image): array => [
                'id' => $image->id,
                'alt_text' => $image->alt_text,
                'caption' => $image->caption,
                'url' => Storage::disk($image->disk)->url($image->path),
            ])
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    private function present(SiteContent $item): array
    {
        $media = $item->featuredMedia;

        return [
            'id' => $item->id,
            'type' => $item->type,
            'title' => $item->title,
            'slug' => $item->slug,
            'subtitle' => $item->subtitle,
            'excerpt' => $item->excerpt,
            'body' => $item->body,
            'featured_media_id' => $item->featured_media_id,
            'featured_image' => $media ? [
                'url' => Storage::disk($media->disk)->url($media->path),
                'alt' => $media->alt_text ?: $item->title,
            ] : null,
            'action_label' => $item->action_label,
            'action_url' => $item->action_url,
            'event_at' => $item->event_at?->format('Y-m-d\TH:i'),
            'rating' => $item->rating,
            'sort_order' => $item->sort_order,
            'status' => $item->status,
            'published_at' => $item->published_at?->format('Y-m-d\TH:i'),
            'updated_at' => $item->updated_at?->toIso8601String(),
        ];
    }
}
