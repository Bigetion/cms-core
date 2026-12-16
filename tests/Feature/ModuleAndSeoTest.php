<?php

namespace Tests\Feature;

use App\Models\Page;
use App\Models\Post;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ModuleAndSeoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_sitemap_includes_only_published_indexable_content_from_enabled_modules(): void
    {
        $indexablePage = $this->createPage('indexable-page');
        $this->createPage('noindex-page', ['robots_index' => false]);
        $this->createPage('draft-page', ['status' => 'draft', 'published_at' => null]);
        $post = Post::factory()->published()->create([
            'slug' => 'indexable-post',
            'robots_index' => true,
        ]);
        Post::factory()->published()->create([
            'slug' => 'noindex-post',
            'robots_index' => false,
        ]);

        $response = $this->get('/sitemap.xml')->assertOk();
        $content = $response->getContent();

        $this->assertSame('application/xml; charset=UTF-8', $response->headers->get('Content-Type'));
        $this->assertStringContainsString(url('/'.$indexablePage->slug), $content);
        $this->assertStringContainsString(route('public.blog.show', $post->slug), $content);
        $this->assertStringNotContainsString(url('/noindex-page'), $content);
        $this->assertStringNotContainsString(url('/draft-page'), $content);
        $this->assertStringNotContainsString(route('public.blog.show', 'noindex-post'), $content);
    }

    public function test_robots_txt_can_disable_search_engine_indexing(): void
    {
        Setting::query()->updateOrCreate(
            ['key' => 'search_engine_indexing'],
            ['value' => false],
        );

        $response = $this->get('/robots.txt')->assertOk();
        $sitemapResponse = $this->get('/sitemap.xml')->assertOk();

        $this->assertSame('text/plain; charset=UTF-8', $response->headers->get('Content-Type'));
        $response->assertSee('Disallow: /');
        $response->assertDontSee('Sitemap:');
        $this->assertStringNotContainsString(url('/'), $sitemapResponse->getContent());
    }

    public function test_selected_homepage_is_omitted_from_sitemap_when_its_robots_setting_is_noindex(): void
    {
        $homepage = $this->createPage('hidden-homepage', ['robots_index' => false]);
        Setting::query()->updateOrCreate(['key' => 'homepage_slug'], ['value' => $homepage->slug]);

        $content = $this->get('/sitemap.xml')->assertOk()->getContent();

        $this->assertStringNotContainsString('<loc>'.rtrim(url('/'), '/').'/</loc>', $content);
        $this->assertStringNotContainsString(url('/'.$homepage->slug), $content);
    }

    public function test_disabled_modules_hide_their_public_and_admin_routes(): void
    {
        config([
            'cms.modules.posts' => false,
            'cms.modules.cctv' => false,
            'cms.modules.site_content' => false,
        ]);
        $admin = User::query()->where('email', 'admin@corecms.test')->firstOrFail();

        $this->get('/blog')->assertNotFound();
        $this->get('/paket-cctv')->assertNotFound();
        $this->get('/layanan')->assertNotFound();
        $this->actingAs($admin)->get('/admin/posts')->assertNotFound();
        $this->actingAs($admin)->get('/admin/cctv-packages')->assertNotFound();
        $this->actingAs($admin)->get('/admin/site-content')->assertNotFound();
        $sitemapContent = $this->get('/sitemap.xml')->assertOk()->getContent();
        $this->assertStringNotContainsString('<loc>'.rtrim(url('/'), '/').'/</loc>', $sitemapContent);
        $this->actingAs($admin)
            ->get('/admin')
            ->assertInertia(fn ($page) => $page
                ->where('modules.posts', false)
                ->where('modules.cctv', false)
                ->where('modules.site_content', false));
    }

    private function createPage(string $slug, array $overrides = []): Page
    {
        return Page::query()->create([
            'title' => $slug,
            'slug' => $slug,
            'template' => 'default',
            'status' => 'published',
            'published_at' => now(),
            'robots_index' => true,
            'robots_follow' => true,
            ...$overrides,
        ]);
    }
}
