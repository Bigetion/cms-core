<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PostCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PostCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Posts/Taxonomy', [
            'items' => PostCategory::query()->withCount('posts')->orderBy('name')->get(),
            'kind' => 'categories',
            'basePath' => '/admin/post-categories',
            'title' => 'Post categories',
            'description' => 'Group articles into clear sections for readers.',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:500'],
        ]);
        $data['slug'] = $this->uniqueSlug($data['slug'] ?: $data['name']);

        PostCategory::query()->create($data);

        return back()->with('success', 'Category created.');
    }

    public function update(Request $request, PostCategory $postCategory): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:500'],
        ]);
        $data['slug'] = $this->uniqueSlug($data['slug'] ?: $data['name'], $postCategory->id);
        $postCategory->update($data);

        return back()->with('success', 'Category updated.');
    }

    public function destroy(PostCategory $postCategory): RedirectResponse
    {
        $postCategory->delete();

        return back()->with('success', 'Category deleted.');
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $base = Str::slug($value) ?: 'category';
        $candidate = $base;
        $counter = 2;

        while (PostCategory::query()
            ->where('slug', $candidate)
            ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
            ->exists()) {
            $candidate = $base.'-'.$counter;
            $counter++;
        }

        return $candidate;
    }
}
