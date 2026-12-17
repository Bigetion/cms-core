<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\Page;
use App\Models\PageRevision;
use App\Models\Setting;
use App\Models\User;
use App\Support\PagePresenter;
use App\Support\Sections\SectionRegistry;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $pages = Page::query()
            ->with(['featuredMedia', 'updater'])
            ->when(
                ! $request->user()->canPermission('pages.publish'),
                fn ($query) => $query->where('created_by', $request->user()->id),
            )
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Pages/Index', [
            'pages' => $pages,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        abort_unless(request()->user()->canPermission('pages.create'), 403);

        return Inertia::render('Admin/Pages/Edit', [
            'page' => null,
            'sectionTypes' => app(SectionRegistry::class)->definitions(),
            'media' => $this->mediaOptions(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()->canPermission('pages.create'), 403);

        $data = $this->validatePage($request);
        $data['slug'] = $this->uniqueSlug($data['slug'] ?: Str::slug($data['title']));
        $data['created_by'] = $request->user()->id;
        $data['updated_by'] = $request->user()->id;
        $data['published_at'] = $data['status'] === 'published'
            ? ($data['published_at'] ?? now())
            : null;

        $page = Page::query()->create($data);
        $this->createRevision($page, $request, 'Created');

        return redirect()->route('admin.pages.edit', $page)->with('success', 'Page created.');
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
    public function edit(Page $page): Response
    {
        $this->authorizeEdit(request()->user(), $page);

        return Inertia::render('Admin/Pages/Edit', [
            'page' => $page->load(['featuredMedia', 'revisions.creator']),
            'sectionTypes' => app(SectionRegistry::class)->definitions(),
            'media' => $this->mediaOptions(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Page $page): RedirectResponse
    {
        $this->authorizeEdit($request->user(), $page);

        $data = $this->validatePage($request);
        $requestedSlug = Str::slug($data['slug'] ?: $data['title']);

        if ($this->isSelectedHomepage($page)) {
            if ($requestedSlug !== $page->slug) {
                throw ValidationException::withMessages([
                    'slug' => 'Choose another homepage before changing this page URL.',
                ]);
            }

            if ($data['status'] !== 'published') {
                throw ValidationException::withMessages([
                    'status' => 'Choose another homepage before unpublishing this page.',
                ]);
            }
        }

        $data['slug'] = $this->uniqueSlug(
            $data['slug'] ?: Str::slug($data['title']),
            $page->id,
        );
        $data['updated_by'] = $request->user()->id;
        $data['published_at'] = $data['status'] === 'published'
            ? ($page->published_at ?? now())
            : null;

        $page->update($data);
        $this->createRevision($page, $request, 'Updated');

        return redirect()->route('admin.pages.edit', $page)->with('success', 'Page updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Page $page): RedirectResponse
    {
        $this->authorizeDelete($request->user(), $page);

        if ($this->isSelectedHomepage($page)) {
            throw ValidationException::withMessages([
                'page' => 'Choose another homepage before archiving this page.',
            ]);
        }

        $page->delete();

        return redirect()->route('admin.pages.index')->with('success', 'Page archived.');
    }

    public function restoreRevision(Request $request, Page $page, PageRevision $revision): RedirectResponse
    {
        $this->authorizeEdit($request->user(), $page);

        if ($revision->page_id !== $page->id) {
            abort(404);
        }

        $snapshot = $revision->snapshot;

        if (! $request->user()->canPermission('pages.publish') && ($snapshot['status'] ?? null) !== 'draft') {
            throw ValidationException::withMessages([
                'revision' => 'You need publish permission to restore a non-draft revision.',
            ]);
        }

        unset($snapshot['id'], $snapshot['created_at'], $snapshot['updated_at'], $snapshot['deleted_at']);
        $snapshot['updated_by'] = $request->user()->id;
        $page->update($snapshot);
        $this->createRevision($page, $request, 'Restored revision');

        return redirect()->route('admin.pages.edit', $page)->with('success', 'Revision restored.');
    }

    public function preview(Request $request, Page $page, PagePresenter $presenter): Response
    {
        $this->authorizeView($request->user(), $page);

        return Inertia::render('Website/ContentPage', $presenter->present(
            $page,
            $request->url(),
            true,
        ));
    }

    /**
     * @return array<int, array{id: int, name: string, url: string}>
     */
    private function mediaOptions(): array
    {
        return Media::query()
            ->where('mime_type', 'like', 'image/%')
            ->latest()
            ->get(['id', 'original_name', 'alt_text', 'disk', 'path'])
            ->map(fn (Media $media): array => [
                'id' => $media->id,
                'name' => $media->alt_text ?: $media->original_name,
                'url' => Storage::disk($media->disk)->url($media->path),
            ])
            ->all();
    }

    private function isSelectedHomepage(Page $page): bool
    {
        $homepageSlug = Setting::query()->where('key', 'homepage_slug')->value('value') ?: 'home';

        return $homepageSlug === $page->slug;
    }

    private function validatePage(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:200'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['nullable', 'string', 'max:100000'],
            'sections' => ['nullable', 'array'],
            'featured_media_id' => [
                'nullable',
                'integer',
                Rule::exists('media', 'id')->where(function (QueryBuilder $query): void {
                    $query->where('mime_type', 'like', 'image/%')->whereNull('deleted_at');
                }),
            ],
            'template' => ['required', 'string', 'max:100'],
            'status' => [
                'required',
                Rule::in($request->user()->canPermission('pages.publish')
                    ? ['draft', 'published', 'archived']
                    : ['draft']),
            ],
            'published_at' => ['nullable', 'date'],
            'seo_title' => ['nullable', 'string', 'max:200'],
            'seo_description' => ['nullable', 'string', 'max:300'],
            'canonical_url' => ['nullable', 'url', 'max:255'],
            'og_title' => ['nullable', 'string', 'max:200'],
            'og_description' => ['nullable', 'string', 'max:300'],
            'og_media_id' => [
                'nullable',
                'integer',
                Rule::exists('media', 'id')->where(function (QueryBuilder $query): void {
                    $query->where('mime_type', 'like', 'image/%')->whereNull('deleted_at');
                }),
            ],
            'robots_index' => ['required', 'boolean'],
            'robots_follow' => ['required', 'boolean'],
        ]);

        try {
            $data['sections'] = app(SectionRegistry::class)->normalize($data['sections'] ?? []);
        } catch (\InvalidArgumentException $exception) {
            throw ValidationException::withMessages([
                'sections' => $exception->getMessage(),
            ]);
        }

        $sectionImageIds = collect($data['sections'])
            ->map(fn (array $section): mixed => $section['data']['imageId'] ?? null)
            ->filter(fn (mixed $id): bool => filter_var($id, FILTER_VALIDATE_INT) !== false)
            ->unique();

        if ($sectionImageIds->isNotEmpty()) {
            $validImageCount = Media::query()
                ->whereKey($sectionImageIds)
                ->where('mime_type', 'like', 'image/%')
                ->count();

            if ($validImageCount !== $sectionImageIds->count()) {
                throw ValidationException::withMessages([
                    'sections' => 'Choose an existing image from the Media Library for each section.',
                ]);
            }
        }

        return $data;
    }

    private function authorizeEdit(User $user, Page $page): void
    {
        abort_unless($user->canPermission('pages.update'), 403);

        $canManageAllPages = $user->canPermission('pages.publish');

        abort_unless($canManageAllPages || $page->created_by === $user->id, 403);
        abort_unless($canManageAllPages || $page->status === 'draft', 403);
    }

    private function authorizeView(User $user, Page $page): void
    {
        abort_unless(
            $user->canPermission('pages.publish') || $page->created_by === $user->id,
            403,
        );
    }

    private function authorizeDelete(User $user, Page $page): void
    {
        abort_unless($user->canPermission('pages.delete'), 403);
        abort_unless($user->canPermission('pages.publish') || $page->created_by === $user->id, 403);
    }

    private function uniqueSlug(string $slug, ?int $ignoreId = null): string
    {
        $base = Str::slug($slug) ?: 'page';
        $candidate = $base;
        $counter = 2;

        while (Page::withTrashed()
            ->where('slug', $candidate)
            ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
            ->exists()) {
            $candidate = $base.'-'.$counter;
            $counter++;
        }

        return $candidate;
    }

    private function createRevision(Page $page, Request $request, string $label): void
    {
        $snapshot = $page->fresh()->toArray();

        PageRevision::query()->create([
            'page_id' => $page->id,
            'created_by' => $request->user()->id,
            'snapshot' => $snapshot,
            'label' => $label,
        ]);
    }
}
