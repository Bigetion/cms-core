<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\ContactSubmission;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function create(): Response
    {
        $component = config('cms.project_profile') === 'company_profile'
            ? 'Website/CompanyProfile/Contact'
            : 'Website/Contact';

        return Inertia::render($component, [
            'settings' => Setting::query()->pluck('value', 'key'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:40'],
            'subject' => ['required', 'string', 'max:200'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        ContactSubmission::query()->create($data);

        return redirect()->route('public.contact.create')
            ->with('success', 'Pesan terkirim. Tim kami akan menghubungi Anda secepatnya.');
    }
}
