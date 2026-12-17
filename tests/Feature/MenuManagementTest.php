<?php

namespace Tests\Feature;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class MenuManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_admin_can_create_add_item_and_delete_item_and_menu(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();

        $this->actingAs($admin)
            ->post('/admin/menus', [
                'name' => 'Test Header',
                'location' => 'test_header',
                'enabled' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('menus', [
            'name' => 'Test Header',
            'location' => 'test_header',
        ]);

        $menuId = Menu::where('location', 'test_header')->value('id');

        $this->actingAs($admin)
            ->put('/admin/menus/'.$menuId, [
                'name' => 'Primary Header',
                'location' => 'primary_header',
                'enabled' => true,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('menus', [
            'id' => $menuId,
            'name' => 'Primary Header',
            'location' => 'primary_header',
        ]);

        $this->actingAs($admin)
            ->post('/admin/menus/'.$menuId.'/items', [
                'label' => 'Tentang',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/blog',
                'parent_id' => null,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertRedirect();

        $itemId = MenuItem::where('menu_id', $menuId)->value('id');

        $this->actingAs($admin)
            ->delete('/admin/menus/'.$menuId.'/items/'.$itemId)
            ->assertRedirect();

        $this->assertDatabaseMissing('menu_items', ['id' => $itemId]);

        $this->actingAs($admin)
            ->delete('/admin/menus/'.$menuId)
            ->assertRedirect();

        $this->assertDatabaseMissing('menus', ['id' => $menuId]);
    }

    public function test_admin_can_edit_nest_and_reorder_menu_items_with_a_three_level_limit(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $menu = Menu::factory()->create();
        $root = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Resources',
            'sort_order' => 1,
        ]);
        $secondRoot = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Guides',
            'sort_order' => 2,
        ]);
        $child = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'parent_id' => $root->id,
            'label' => 'Company',
            'sort_order' => 1,
        ]);

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$secondRoot->id}", [
                'label' => 'Guides',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/blog',
                'parent_id' => $root->id,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertRedirect();

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$secondRoot->id}/move", ['direction' => 'up'])
            ->assertRedirect();

        $this->assertDatabaseHas('menu_items', [
            'id' => $secondRoot->id,
            'parent_id' => $root->id,
            'sort_order' => 1,
        ]);

        $thirdLevel = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'parent_id' => $secondRoot->id,
            'sort_order' => 1,
        ]);

        $this->actingAs($admin)
            ->get('/admin/menus')
            ->assertOk()
            ->assertInertia(fn (Assert $response) => $response
                ->where('menus.0.items.0.id', $root->id)
                ->where('menus.0.items.0.children.0.id', $secondRoot->id)
                ->where('menus.0.items.0.children.0.children.0.id', $thirdLevel->id)
                ->where('menuItems.0.children.0.children.0.id', $thirdLevel->id));

        $this->actingAs($admin)
            ->post("/admin/menus/{$menu->id}/items", [
                'label' => 'Too deep',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/too-deep',
                'parent_id' => $thirdLevel->id,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertSessionHasErrors('parent_id');

        $this->assertDatabaseMissing('menu_items', ['label' => 'Too deep']);

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$root->id}", [
                'label' => 'Resources',
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/resources',
                'parent_id' => $thirdLevel->id,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertSessionHasErrors('parent_id');

        $this->assertDatabaseHas('menu_items', [
            'id' => $root->id,
            'parent_id' => null,
        ]);

        $this->assertModelExists($child);
    }

    public function test_menu_editor_rejects_cross_menu_parents_and_unsafe_custom_urls(): void
    {
        $admin = User::where('email', 'admin@corecms.test')->firstOrFail();
        $menu = Menu::factory()->create();
        $otherMenu = Menu::factory()->create();
        $item = MenuItem::factory()->create(['menu_id' => $menu->id]);
        $foreignParent = MenuItem::factory()->create(['menu_id' => $otherMenu->id]);

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$item->id}", [
                'label' => $item->label,
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/safe-path',
                'parent_id' => $foreignParent->id,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertSessionHasErrors('parent_id');

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$foreignParent->id}", [
                'label' => $foreignParent->label,
                'link_type' => 'custom',
                'page_id' => null,
                'url' => '/safe-path',
                'parent_id' => null,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertNotFound();

        $this->actingAs($admin)
            ->patch("/admin/menus/{$menu->id}/items/{$item->id}", [
                'label' => $item->label,
                'link_type' => 'custom',
                'page_id' => null,
                'url' => 'javascript:alert(1)',
                'parent_id' => null,
                'open_in_new_tab' => false,
                'enabled' => true,
            ])
            ->assertSessionHasErrors('url');
    }

    public function test_public_header_uses_enabled_menu_items_and_hides_unpublished_pages(): void
    {
        $menu = Menu::factory()->create(['location' => 'header']);
        $aboutPage = Page::query()->create([
            'title' => 'About',
            'slug' => 'about',
            'template' => 'default',
            'status' => 'published',
            'published_at' => now(),
            'robots_index' => true,
            'robots_follow' => true,
        ]);
        $draftPage = Page::factory()->create([
            'title' => 'Draft page',
            'slug' => 'draft-nav-page',
            'status' => 'draft',
            'published_at' => null,
        ]);

        MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Tentang',
            'link_type' => 'page',
            'page_id' => $aboutPage->id,
            'url' => null,
            'sort_order' => 1,
        ]);
        $parent = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Resources',
            'link_type' => 'custom',
            'url' => '/resources',
            'sort_order' => 2,
        ]);
        $articles = MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'parent_id' => $parent->id,
            'label' => 'Articles',
            'link_type' => 'custom',
            'url' => '/blog',
            'sort_order' => 1,
        ]);
        MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'parent_id' => $articles->id,
            'label' => 'Guides',
            'link_type' => 'custom',
            'url' => '/blog/guides',
            'sort_order' => 1,
        ]);
        MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Draft',
            'link_type' => 'page',
            'page_id' => $draftPage->id,
            'url' => null,
            'sort_order' => 3,
        ]);
        MenuItem::factory()->create([
            'menu_id' => $menu->id,
            'label' => 'Disabled',
            'link_type' => 'custom',
            'url' => '/disabled',
            'enabled' => false,
            'sort_order' => 4,
        ]);

        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('publicNavigation', 2)
                ->where('publicNavigation.0.href', '/about')
                ->where('publicNavigation.1.children.0.href', '/blog')
                ->where('publicNavigation.1.children.0.children.0.href', '/blog/guides'));
    }

    public function test_author_cannot_manage_navigation_menus(): void
    {
        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create([
            'role_id' => $authorRole->id,
            'active' => true,
        ]);

        $this->actingAs($author)->get('/admin/menus')->assertForbidden();
    }
}
