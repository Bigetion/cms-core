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

    public function test_profile_seeds_complete_personal_blog(): void
    {
        $this->seed();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Home')
                ->where('settings.website_name', 'Jurnal Senja')
                ->has('featuredStory')
                ->has('latestStories', 6)
                ->has('popularStories', 4)
                ->has('categories', 4)
                ->has('tags', 8)
                ->has('stats', 4));

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Index')
                ->has('stories.data', 9)
                ->has('categories', 4)
                ->has('tags', 8));

        $this->get('/blog/sepiring-kopi-dan-pagi-hujan')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Show')
                ->where('story.title', 'Sepiring kopi dan pagi yang diguyur hujan')
                ->has('relatedStories', 1));

        $this->get('/tentang')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/About')
                ->where('page.title', 'Tentang Jurnal Senja'));

        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Contact'));
    }

    public function test_blog_archive_supports_search_tag_and_sort_filters(): void
    {
        $this->seed();

        $this->get('/blog?search=kopi')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Index')
                ->has('stories.data', 1)
                ->where('stories.data.0.slug', 'sepiring-kopi-dan-pagi-hujan'));

        $this->get('/blog?tag=refleksi')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Index')
                ->has('stories.data', 5));

        $this->get('/blog?sort=oldest')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Website/BlogProfile/Index')
                ->where('filters.sort', 'oldest')
                ->has('stories.data', 9));
    }

    public function test_blog_profile_seeder_is_repeatable(): void
    {
        $this->seed();
        $this->seed();

        $this->assertDatabaseCount('posts', 12);
        $this->assertDatabaseCount('post_categories', 4);
        $this->assertDatabaseCount('tags', 8);
        $this->assertDatabaseCount('pages', 3);
        $this->assertDatabaseCount('menus', 1);
        $this->assertDatabaseCount('menu_items', 8);
    }

    public function test_disabled_posts_module_has_no_blog_content_or_public_route(): void
    {
        config(['cms.modules.posts' => false]);

        $this->seed();

        $this->assertDatabaseCount('posts', 0);
        $this->assertDatabaseCount('post_categories', 0);
        $this->assertDatabaseCount('tags', 0);
        $this->assertDatabaseCount('pages', 3);
        $this->get('/blog')->assertNotFound();
        $this->get('/tentang')->assertOk();
        $this->get('/kontak')->assertOk();

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('publicNavigation.0.label', 'Beranda')
                ->has('publicNavigation', 3)
                ->where('featuredStory', null)
                ->has('latestStories', 0)
                ->has('popularStories', 0)
                ->has('categories', 0)
                ->has('tags', 0));
    }
}
