<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactSubmission;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContactSubmissionController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'status' => ['nullable', Rule::in(['new', 'read', 'replied', 'archived'])],
        ]);

        return Inertia::render('Admin/ContactSubmissions/Index', [
            'submissions' => ContactSubmission::query()
                ->with('handler:id,name')
                ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
                ->latest()
                ->paginate(20)
                ->withQueryString(),
            'filters' => ['status' => $filters['status'] ?? ''],
            'newCount' => ContactSubmission::query()->where('status', 'new')->count(),
        ]);
    }

    public function show(ContactSubmission $contactSubmission): Response
    {
        return Inertia::render('Admin/ContactSubmissions/Show', [
            'submission' => $contactSubmission->load('handler:id,name'),
        ]);
    }

    public function update(Request $request, ContactSubmission $contactSubmission): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['new', 'read', 'replied', 'archived'])],
            'admin_note' => ['nullable', 'string', 'max:5000'],
        ]);

        $isNew = $data['status'] === 'new';
        $contactSubmission->update([
            ...$data,
            'handled_by' => $isNew ? null : $request->user()->id,
            'handled_at' => $isNew ? null : now(),
        ]);

        return back()->with('success', 'Contact submission updated.');
    }
}
