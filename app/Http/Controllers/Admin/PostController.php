<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::in(['draft', 'published', 'archived'])],
        ]);

        $query = Post::query()
            ->with(['category:id,name,slug', 'creator:id,name'])
            ->select(['id', 'category_id', 'created_by', 'title', 'slug', 'status', 'published_at', 'updated_at']);

        if (! $request->user()->canPermission('posts.publish')) {
            $query->where('created_by', $request->user()->id);
        }

        $posts = $query
            ->when($filters['search'] ?? null, function ($query, string $search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->orderByDesc('updated_at')
            ->orderByDesc('id')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Posts/Index', [
            'posts' => $posts,
            'filters' => $filters,
            'canCreate' => $request->user()->canPermission('posts.create'),
            'canDelete' => $request->user()->canPermission('posts.delete'),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->canPermission('posts.create'), 403);

        return Inertia::render('Admin/Posts/Edit', [
            'post' => null,
            ...$this->formOptions($request->user()),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()->canPermission('posts.create'), 403);

        $data = $this->validatePost($request);
        $tagIds = $data['tag_ids'] ?? [];
        unset($data['tag_ids']);

        $data['slug'] = $this->uniqueSlug($data['slug'] ?? $data['title']);
        $data['created_by'] = $request->user()->id;
        $data['updated_by'] = $request->user()->id;
        $data['published_at'] = $data['status'] === 'published'
            ? ($data['published_at'] ?? now())
            : null;

        $post = DB::transaction(function () use ($data, $tagIds): Post {
            $post = Post::query()->create($data);
            $post->tags()->sync($tagIds);

            return $post;
        });

        return redirect()->route('admin.posts.edit', $post)->with('success', 'Post created.');
    }

    public function edit(Request $request, Post $post): Response
    {
        $this->authorizeEdit($request->user(), $post);
        $post->load('tags');

        return Inertia::render('Admin/Posts/Edit', [
            'post' => [
                ...$post->only([
                    'id', 'category_id', 'featured_media_id', 'title', 'slug', 'excerpt',
                    'content', 'status', 'seo_title', 'seo_description', 'canonical_url',
                    'robots_index', 'robots_follow', 'comments_enabled',
                ]),
                'published_at' => $post->published_at?->format('Y-m-d\TH:i'),
                'tag_ids' => $post->tags->modelKeys(),
            ],
            ...$this->formOptions($request->user()),
        ]);
    }

    public function update(Request $request, Post $post): RedirectResponse
    {
        $this->authorizeEdit($request->user(), $post);

        $data = $this->validatePost($request);
        $tagIds = $data['tag_ids'] ?? [];
        unset($data['tag_ids']);

        $data['slug'] = $this->uniqueSlug($data['slug'] ?? $data['title'], $post->id);
        $data['updated_by'] = $request->user()->id;
        $data['published_at'] = $data['status'] === 'published'
            ? ($data['published_at'] ?? $post->published_at ?? now())
            : null;

        DB::transaction(function () use ($data, $tagIds, $post): void {
            $post->update($data);
            $post->tags()->sync($tagIds);
        });

        return redirect()->route('admin.posts.edit', $post)->with('success', 'Post updated.');
    }

    public function destroy(Request $request, Post $post): RedirectResponse
    {
        $this->authorizeDelete($request->user(), $post);

        $post->delete();

        return redirect()->route('admin.posts.index')->with('success', 'Post archived.');
    }

    public function bulkArchive(Request $request): RedirectResponse
    {
        abort_unless($request->user()->canPermission('posts.delete'), 403);

        $validated = $request->validate([
            'post_ids' => ['required', 'array', 'min:1', 'max:100'],
            'post_ids.*' => [
                'required',
                'integer',
                'distinct',
                Rule::exists('posts', 'id')->whereNull('deleted_at'),
            ],
        ]);
        $posts = Post::query()->whereKey($validated['post_ids'])->get();

        foreach ($posts as $post) {
            $this->authorizeDelete($request->user(), $post);
        }

        DB::transaction(function () use ($posts): void {
            foreach ($posts as $post) {
                $post->delete();
            }
        });

        $postCount = $posts->count();
        $successMessage = $postCount === 1
            ? '1 post archived.'
            : "{$postCount} posts archived.";

        return redirect()
            ->route('admin.posts.index')
            ->with('success', $successMessage);
    }

    /**
     * @return array<string, mixed>
     */
    private function formOptions(User $user): array
    {
        return [
            'categories' => PostCategory::query()->orderBy('name')->get(['id', 'name']),
            'tags' => Tag::query()->orderBy('name')->get(['id', 'name']),
            'media' => Media::query()
                ->where('mime_type', 'like', 'image/%')
                ->latest()
                ->get(['id', 'original_name', 'alt_text', 'disk', 'path'])
                ->map(fn (Media $media): array => [
                    'id' => $media->id,
                    'name' => $media->alt_text ?: $media->original_name,
                    'url' => Storage::disk($media->disk)->url($media->path),
                ]),
            'canPublish' => $user->canPermission('posts.publish'),
            'canDelete' => $user->canPermission('posts.delete'),
        ];
    }

    private function validatePost(Request $request): array
    {
        $user = $request->user();

        return $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:200'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'string', 'max:100000'],
            'category_id' => ['nullable', 'integer', 'exists:post_categories,id'],
            'tag_ids' => ['nullable', 'array'],
            'tag_ids.*' => ['integer', 'exists:tags,id'],
            'featured_media_id' => [
                'nullable',
                'integer',
                Rule::exists('media', 'id')->where(function (QueryBuilder $query): void {
                    $query->where('mime_type', 'like', 'image/%')->whereNull('deleted_at');
                }),
            ],
            'status' => [
                'required',
                Rule::in($user->canPermission('posts.publish') ? ['draft', 'published', 'archived'] : ['draft']),
            ],
            'published_at' => ['nullable', 'date'],
            'seo_title' => ['nullable', 'string', 'max:200'],
            'seo_description' => ['nullable', 'string', 'max:300'],
            'canonical_url' => ['nullable', 'url', 'max:2048'],
            'robots_index' => ['required', 'boolean'],
            'robots_follow' => ['required', 'boolean'],
            'comments_enabled' => ['required', 'boolean'],
        ]);
    }

    private function authorizeEdit(User $user, Post $post): void
    {
        abort_unless($user->canPermission('posts.update'), 403);
        abort_unless($user->canPermission('posts.publish') || $post->created_by === $user->id, 403);
        abort_unless($user->canPermission('posts.publish') || $post->status === 'draft', 403);
    }

    private function authorizeDelete(User $user, Post $post): void
    {
        abort_unless($user->canPermission('posts.delete'), 403);
        abort_unless($user->canPermission('posts.publish') || $post->created_by === $user->id, 403);
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $base = Str::slug($value) ?: 'post';
        $candidate = $base;
        $counter = 2;

        while (Post::withTrashed()
            ->where('slug', $candidate)
            ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
            ->exists()) {
            $candidate = $base.'-'.$counter;
            $counter++;
        }

        return $candidate;
    }
}
