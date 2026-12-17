<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\Page;
use App\Models\Post;
use App\Models\SiteContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MediaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Media/Index', [
            'media' => Media::query()
                ->with('uploader')
                ->latest()
                ->paginate(24),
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
        $request->validate([
            'file' => ['required', 'file', 'max:5120', 'mimes:jpg,jpeg,png,webp,pdf'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'caption' => ['nullable', 'string', 'max:1000'],
        ]);

        $uploaded = $request->file('file');
        $storedName = Str::uuid().'.'.$uploaded->extension();
        $path = $uploaded->storeAs('media', $storedName, 'public');

        Media::query()->create([
            'original_name' => $uploaded->getClientOriginalName(),
            'stored_name' => $storedName,
            'disk' => 'public',
            'path' => $path,
            'mime_type' => $uploaded->getMimeType() ?: 'application/octet-stream',
            'size' => $uploaded->getSize() ?: 0,
            'alt_text' => $request->input('alt_text'),
            'caption' => $request->input('caption'),
            'uploaded_by' => $request->user()->id,
        ]);

        return redirect()->route('admin.media.index')->with('success', 'Media uploaded.');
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
    public function update(Request $request, Media $medium)
    {
        $data = $request->validate([
            'alt_text' => ['nullable', 'string', 'max:255'],
            'caption' => ['nullable', 'string', 'max:1000'],
        ]);

        $medium->update($data);

        return redirect()->route('admin.media.index')->with('success', 'Media updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Media $medium)
    {
        $referencedByPage = Page::withTrashed()
            ->where(function ($query) use ($medium) {
                $query->where('featured_media_id', $medium->id)
                    ->orWhere('og_media_id', $medium->id);
            })
            ->exists();
        $referencedByPost = Post::withTrashed()
            ->where('featured_media_id', $medium->id)
            ->exists();
        $referencedBySiteContent = SiteContent::withTrashed()
            ->where('featured_media_id', $medium->id)
            ->exists();
        $referencedBySection = Page::withTrashed()
            ->whereNotNull('sections')
            ->select('sections')
            ->cursor()
            ->contains(fn (Page $page): bool => collect($page->sections ?? [])
                ->contains(fn (array $section): bool => (int) ($section['data']['imageId'] ?? 0) === $medium->id));

        if ($referencedByPage || $referencedByPost || $referencedBySiteContent || $referencedBySection) {
            return back()->withErrors([
                'media' => 'This media item is referenced by website content. Remove the reference before deleting it.',
            ]);
        }

        Storage::disk($medium->disk)->delete($medium->path);
        $medium->delete();

        return redirect()->route('admin.media.index')->with('success', 'Media deleted.');
    }
}
