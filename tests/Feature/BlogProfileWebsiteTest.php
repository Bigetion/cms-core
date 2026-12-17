<?php

namespace Tests\Feature;

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BlogProfileWebsiteTest extends TestCase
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

        putenv('CMS_PROJECT_PROFILE=blog');
        $_ENV['CMS_PROJECT_PROFILE'] = 'blog';
        $_SERVER['CMS_PROJECT_PROFILE'] = 'blog';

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
            'cms.project_profile' => 'blog',
            'cms.modules.posts' => true,
            'cms.modules.site_content' => false,
        ]);
    }

    public function test_profile_seeds_personal_blog_home_and_published_articles(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Home')
                ->where('settings.website_name', 'Jurnal Senja')
                ->has('featuredStory')
                ->has('latestStories', 3)
                ->has('categories', 3));

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Blog/Index')
                ->has('posts.data', 5));

        $this->get('/blog/sepiring-kopi-dan-pagi-hujan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/Blog/Show')
                ->where('post.title', 'Sepiring kopi dan pagi yang diguyur hujan'));
    }

    public function test_blog_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('posts', 5);
        $this->assertDatabaseCount('post_categories', 3);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 3);
    }

    public function test_disabled_posts_module_has_no_blog_content_or_public_route(): void
    {
        config(['cms.modules.posts' => false]);

        $this->seed();

        $this->assertDatabaseCount('posts', 0);
        $this->assertDatabaseCount('post_categories', 0);
        $this->get('/blog')->assertNotFound();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 2));
    }
}
