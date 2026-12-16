<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PostComment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CommentController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'status' => ['nullable', Rule::in(['pending', 'approved', 'spam'])],
        ]);

        return Inertia::render('Admin/Comments/Index', [
            'comments' => PostComment::query()
                ->whereHas('post')
                ->with(['post:id,title,slug', 'moderator:id,name'])
                ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
                ->latest()
                ->paginate(20)
                ->withQueryString(),
            'filters' => ['status' => $filters['status'] ?? ''],
            'pendingCount' => PostComment::query()->where('status', 'pending')->whereHas('post')->count(),
        ]);
    }

    public function update(Request $request, PostComment $comment): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['pending', 'approved', 'spam'])],
        ]);

        $isPending = $data['status'] === 'pending';
        $comment->update([
            'status' => $data['status'],
            'moderated_by' => $isPending ? null : $request->user()->id,
            'moderated_at' => $isPending ? null : now(),
        ]);

        return back()->with('success', 'Comment moderation updated.');
    }

    public function destroy(PostComment $comment): RedirectResponse
    {
        $comment->delete();

        return back()->with('success', 'Comment deleted.');
    }
}
