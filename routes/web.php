<?php

use App\Http\Controllers\Admin\ActivityLogController;
use App\Http\Controllers\Admin\CommentController;
use App\Http\Controllers\Admin\ContactSubmissionController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\MenuController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\PostCategoryController;
use App\Http\Controllers\Admin\PostController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\SiteContentController as AdminSiteContentController;
use App\Http\Controllers\Admin\TagController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Frontend\PageController as FrontendPageController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\PostCommentController;
use App\Http\Controllers\Public\SeoController;
use App\Http\Controllers\Public\SiteContentController as PublicSiteContentController;
use App\Http\Controllers\Public\VillageController;
use App\Http\Middleware\EnsureActiveUser;
use App\Http\Middleware\RecordAdminActivity;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

if (config('cms.project_profile') === 'desa') {
    Route::get('/', [VillageController::class, 'home'])->name('public.home');
    Route::get('/profil-desa', [VillageController::class, 'profile'])->name('public.village.profile');
    Route::get('/potensi-desa', [VillageController::class, 'potential'])->name('public.village.potential');
    Route::get('/data-publik', [VillageController::class, 'information'])->name('public.village.information');
    Route::get('/data-publik/{slug}', [VillageController::class, 'informationDetail'])->name('public.village.information.show');
    Route::middleware('module:site_content')->group(function (): void {
        Route::get('/layanan', [VillageController::class, 'services'])->name('public.village.services');
        Route::get('/layanan/{slug}', [VillageController::class, 'service'])->name('public.village.services.show');
        Route::get('/pengumuman', [VillageController::class, 'announcements'])->name('public.village.announcements');
        Route::get('/pengumuman/{slug}', [VillageController::class, 'announcement'])->name('public.village.announcements.show');
        Route::get('/pemerintahan', [VillageController::class, 'governance'])->name('public.village.governance');
        Route::get('/galeri', [VillageController::class, 'gallery'])->name('public.village.gallery');
    });
} else {
    Route::get('/', [FrontendPageController::class, 'home'])->name('public.home');
}

Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])->name('public.sitemap');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('public.robots');

Route::middleware('module:posts')->group(function (): void {
    Route::get('/blog', [BlogController::class, 'index'])->name('public.blog.index');
    Route::post('/blog/{slug}/comments', [PostCommentController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('public.blog.comments.store');
    Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('public.blog.show');
});

Route::get('/kontak', [ContactController::class, 'create'])->name('public.contact.create');
Route::post('/kontak', [ContactController::class, 'store'])
    ->middleware('throttle:3,1')
    ->name('public.contact.store');
if (config('cms.project_profile') !== 'desa') {
    Route::middleware('module:site_content')->group(function (): void {
        Route::get('/layanan', [PublicSiteContentController::class, 'services'])->name('public.services');
        Route::get('/layanan/{slug}', [PublicSiteContentController::class, 'showService'])->name('public.services.show');
        Route::get('/tim', [PublicSiteContentController::class, 'team'])->name('public.team');
        Route::get('/testimoni', [PublicSiteContentController::class, 'testimonials'])->name('public.testimonials');
        Route::get('/pengumuman', [PublicSiteContentController::class, 'announcements'])->name('public.announcements');
        Route::get('/pengumuman/{slug}', [PublicSiteContentController::class, 'showAnnouncement'])->name('public.announcements.show');
        Route::get('/galeri', [PublicSiteContentController::class, 'gallery'])->name('public.gallery');
    });
}

Route::get('/login', LoginController::class)->name('login');
Route::post('/login', LoginController::class);
Route::post('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();

    return redirect()->route('login');
})->middleware('auth')->name('logout');

Route::middleware('guest')->group(function () {
    Route::get('/forgot-password', [PasswordResetLinkController::class, 'create'])
        ->name('password.request');
    Route::post('/forgot-password', [PasswordResetLinkController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('password.email');
    Route::get('/reset-password/{token}', [NewPasswordController::class, 'create'])
        ->name('password.reset');
    Route::post('/reset-password', [NewPasswordController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('password.update');
});

Route::middleware([
    'auth',
    EnsureActiveUser::class,
    RecordAdminActivity::class,
])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', DashboardController::class)->middleware('can:dashboard.view')->name('dashboard');
    Route::get('profile', [ProfileController::class, 'edit'])->name('profile');
    Route::patch('profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::put('profile/password', [ProfileController::class, 'updatePassword'])
        ->middleware('throttle:6,1')
        ->name('profile.password.update');
    Route::get('activity-logs', [ActivityLogController::class, 'index'])
        ->middleware('can:activity.view')
        ->name('activity-logs.index');
    Route::resource('users', UserController::class)
        ->except(['create', 'edit', 'show'])
        ->middleware('can:users.manage');
    Route::resource('roles', RoleController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->middleware('can:users.manage');
    Route::resource('pages', PageController::class)
        ->except(['show'])
        ->middleware('can:pages.view');
    Route::post('pages/{page}/revisions/{revision}/restore', [PageController::class, 'restoreRevision'])
        ->middleware('can:pages.update')
        ->name('pages.revisions.restore');
    Route::get('pages/{page}/preview', [PageController::class, 'preview'])
        ->middleware('can:pages.view')
        ->name('pages.preview');
    Route::resource('media', MediaController::class)
        ->except(['create', 'edit', 'show'])
        ->middleware('can:media.manage');
    Route::resource('menus', MenuController::class)
        ->except(['create', 'edit', 'show'])
        ->middleware('can:menus.manage');
    Route::post('menus/{menu}/items', [MenuController::class, 'storeItem'])
        ->middleware('can:menus.manage')
        ->name('menus.items.store');
    Route::patch('menus/{menu}/items/{item}', [MenuController::class, 'updateItem'])
        ->middleware('can:menus.manage')
        ->scopeBindings()
        ->name('menus.items.update');
    Route::patch('menus/{menu}/items/{item}/move', [MenuController::class, 'moveItem'])
        ->middleware('can:menus.manage')
        ->scopeBindings()
        ->name('menus.items.move');
    Route::delete('menus/{menu}/items/{item}', [MenuController::class, 'destroyItem'])
        ->middleware('can:menus.manage')
        ->scopeBindings()
        ->name('menus.items.destroy');
    Route::match(['get', 'post'], 'settings', SettingController::class)
        ->middleware('can:settings.manage')
        ->name('settings');
    Route::resource('posts', PostController::class)
        ->except(['show'])
        ->middleware(['can:posts.view', 'module:posts']);
    Route::resource('post-categories', PostCategoryController::class)
        ->parameters(['post-categories' => 'postCategory'])
        ->only(['index', 'store', 'update', 'destroy'])
        ->middleware(['can:posts.categories.manage', 'module:posts']);
    Route::resource('tags', TagController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->middleware(['can:posts.tags.manage', 'module:posts']);
    Route::post('posts/bulk-archive', [PostController::class, 'bulkArchive'])
        ->middleware(['can:posts.view', 'module:posts'])
        ->name('posts.bulk-archive');
    Route::get('comments', [CommentController::class, 'index'])
        ->middleware(['can:comments.manage', 'module:posts'])
        ->name('comments.index');
    Route::patch('comments/{comment}', [CommentController::class, 'update'])
        ->middleware(['can:comments.manage', 'module:posts'])
        ->name('comments.update');
    Route::delete('comments/{comment}', [CommentController::class, 'destroy'])
        ->middleware(['can:comments.manage', 'module:posts'])
        ->name('comments.destroy');
    Route::resource('contact-submissions', ContactSubmissionController::class)
        ->only(['index', 'show', 'update'])
        ->middleware('can:contacts.manage');
    Route::resource('site-content', AdminSiteContentController::class)
        ->parameters(['site-content' => 'siteContent'])
        ->except(['show'])
        ->middleware(['can:site-content.manage', 'module:site_content']);
});

Route::get('/{slug}', FrontendPageController::class)
    ->where('slug', '^(?!admin|login|logout)(.+)$')
    ->name('public.page');
