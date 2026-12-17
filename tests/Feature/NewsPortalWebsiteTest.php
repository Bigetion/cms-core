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

    public function test_profile_seeds_editorial_homepage_and_posts_archive(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/NewsPortal/Home')
                ->where('settings.website_name', 'Kabar Rantau')
                ->has('leadStory')
                ->has('latestStories', 5)
                ->has('categories', 4));

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Blog/Index')
                ->has('posts.data', 6));

        $this->get('/blog/ruang-baca-di-bantaran-sungai')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Blog/Show')
                ->where('post.title', 'Ruang baca tumbuh di bantaran Sungai Lestari'));
    }

    public function test_news_portal_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('posts', 6);
        $this->assertDatabaseCount('post_categories', 4);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 4);
    }

    public function test_disabled_posts_module_has_no_news_content_or_public_routes(): void
    {
        config(['cms.modules.posts' => false]);

        $this->seed();

        $this->assertDatabaseCount('posts', 0);
        $this->assertDatabaseCount('post_categories', 0);

        $this->get('/blog')->assertNotFound();
        $this->get('/berita')->assertNotFound();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 1));
    }
}
