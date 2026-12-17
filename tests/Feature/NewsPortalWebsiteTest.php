<?php

namespace Tests\Feature;

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NewsPortalWebsiteTest extends TestCase
{
    use RefreshDatabase;

    public function createApplication(): Application
    {
        $environmentKeys = ['CMS_PROJECT_PROFILE'];
        $previousValues = [];

        foreach ($environmentKeys as $key) {
            $previousValues[$key] = [
                'process' => getenv($key),
                'env' => $_ENV[$key] ?? null,
                'server' => $_SERVER[$key] ?? null,
                'had_env' => array_key_exists($key, $_ENV),
                'had_server' => array_key_exists($key, $_SERVER),
            ];
        }

        putenv('CMS_PROJECT_PROFILE=news_portal');
        $_ENV['CMS_PROJECT_PROFILE'] = 'news_portal';
        $_SERVER['CMS_PROJECT_PROFILE'] = 'news_portal';

        try {
            return parent::createApplication();
        } finally {
            foreach ($previousValues as $key => $values) {
                if ($values['process'] === false) {
                    putenv($key);
                } else {
                    putenv($key.'='.$values['process']);
                }

                if ($values['had_env']) {
                    $_ENV[$key] = $values['env'];
                } else {
                    unset($_ENV[$key]);
                }

                if ($values['had_server']) {
                    $_SERVER[$key] = $values['server'];
                } else {
                    unset($_SERVER[$key]);
                }
            }
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'cms.project_profile' => 'news_portal',
            'cms.modules.posts' => true,
            'cms.modules.site_content' => false,
        ]);
    }

    public function test_profile_seeds_complete_editorial_portal(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Home')
                ->where('settings.website_name', 'Kabar Rantau')
                ->has('leadStory')
                ->has('latestStories', 6)
                ->has('popularStories', 5)
                ->has('categories', 5)
                ->has('tags', 8)
                ->has('stats', 4));

        $this->get('/berita')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Index')
                ->has('stories.data', 9)
                ->has('categories', 5)
                ->has('tags', 8));

        $this->get('/berita/ruang-baca-di-bantaran-sungai')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Show')
                ->where('story.title', 'Ruang baca tumbuh di bantaran Sungai Lestari')
                ->has('relatedStories', 2));

        $this->get('/rubrik/daerah')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Index')
                ->where('filters.category', 'daerah')
                ->has('stories.data', 3));

        $this->get('/tentang-redaksi')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/About')
                ->where('page.title', 'Tentang Redaksi'));

        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Contact'));
    }

    public function test_news_archive_supports_search_tag_and_sort_filters(): void
    {
        $this->seed();

        $this->get('/berita?search=ruang+baca')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Index')
                ->has('stories.data', 1)
                ->where('stories.data.0.slug', 'ruang-baca-di-bantaran-sungai'));

        $this->get('/berita?tag=iklim')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Index')
                ->has('stories.data', 5));

        $this->get('/berita?sort=oldest')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Index')
                ->where('filters.sort', 'oldest')
                ->has('stories.data', 9));
    }

    public function test_news_portal_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('posts', 12);
        $this->assertDatabaseCount('post_categories', 5);
        $this->assertDatabaseCount('tags', 8);
        $this->assertDatabaseCount('pages', 3);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 8);
    }

    public function test_disabled_posts_module_has_no_news_content_or_public_routes(): void
    {
        config(['cms.modules.posts' => false]);

        $this->seed();

        $this->assertDatabaseCount('posts', 0);
        $this->assertDatabaseCount('post_categories', 0);
        $this->assertDatabaseCount('tags', 0);
        $this->assertDatabaseCount('pages', 3);

        $this->get('/blog')->assertNotFound();
        $this->get('/berita')->assertNotFound();
        $this->get('/rubrik/daerah')->assertNotFound();
        $this->get('/tentang-redaksi')->assertOk();
        $this->get('/kontak')->assertOk();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 3)
                ->where('leadStory', null)
                ->has('latestStories', 0)
                ->has('popularStories', 0)
                ->has('categories', 0)
                ->has('tags', 0));
    }
}
