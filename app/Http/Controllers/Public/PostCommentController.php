<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PostCommentController extends Controller
{
    public function store(Request $request, string $slug): RedirectResponse
    {
        $post = Post::query()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();

        abort_unless($post->comments_enabled, 404);

        $data = $request->validate([
            'author_name' => ['required', 'string', 'max:120'],
            'author_email' => ['required', 'email', 'max:255'],
            'content' => ['required', 'string', 'max:5000'],
        ]);

        $post->comments()->create([
            ...$data,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Terima kasih. Komentar Anda akan tampil setelah ditinjau.');
    }
}
