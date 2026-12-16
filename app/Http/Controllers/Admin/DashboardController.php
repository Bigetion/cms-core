<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response
    {
        $canManageUsers = $request->user()->canPermission('users.manage');
        $metrics = [
            'publishedPages' => Page::query()->where('status', 'published')->count(),
            'draftPages' => Page::query()->where('status', 'draft')->count(),
        ];

        if ($canManageUsers) {
            $metrics['users'] = User::query()->count();
            $metrics['activeUsers'] = User::query()->where('active', true)->count();
        }

        return Inertia::render('Admin/Dashboard', [
            'metrics' => $metrics,
            'canManageUsers' => $canManageUsers,
            'recentUsers' => $canManageUsers ? User::query()
                ->with('role')
                ->latest()
                ->limit(5)
                ->get(['id', 'name', 'email', 'role_id', 'active', 'created_at']) : [],
        ]);
    }
}
