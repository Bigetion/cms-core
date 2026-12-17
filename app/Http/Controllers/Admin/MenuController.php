<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Rules\SafeUrl;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MenuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Menus/Index', [
            'menus' => Menu::query()
                ->with([
                    'items' => fn ($query) => $query->whereNull('parent_id')->orderBy('sort_order'),
                    'items.page',
                    'items.children.page',
                    'items.children.children.page',
                ])
                ->orderBy('name')
                ->get(),
            'menuItems' => MenuItem::query()
                ->with(['children', 'children.children'])
                ->whereNull('parent_id')
                ->orderBy('sort_order')
                ->get(['id', 'menu_id', 'parent_id', 'label', 'sort_order']),
            'pages' => Page::query()->published()->orderBy('title')->get(['id', 'title', 'slug']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'location' => ['required', 'string', 'max:100', 'alpha_dash', 'unique:menus,location'],
            'enabled' => ['required', 'boolean'],
        ]);

        Menu::query()->create($data);

        return redirect()->route('admin.menus.index')->with('success', 'Menu created.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Menu $menu)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'location' => [
                'required',
                'string',
                'max:100',
                'alpha_dash',
                Rule::unique('menus', 'location')->ignore($menu->id),
            ],
            'enabled' => ['required', 'boolean'],
        ]);

        $menu->update($data);

        return redirect()->route('admin.menus.index')->with('success', 'Menu updated.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Menu $menu)
    {
        $menu->delete();

        return redirect()->route('admin.menus.index')->with('success', 'Menu deleted.');
    }

    public function storeItem(Request $request, Menu $menu)
    {
        $data = $request->validate([
            'label' => ['required', 'string', 'max:150'],
            'link_type' => ['required', Rule::in(['page', 'custom'])],
            'page_id' => ['nullable', 'integer', 'exists:pages,id', 'required_if:link_type,page'],
            'url' => ['nullable', 'string', 'max:255', 'required_if:link_type,custom', new SafeUrl],
            'parent_id' => [
                'nullable',
                'integer',
                Rule::exists('menu_items', 'id')->where('menu_id', $menu->id),
            ],
            'open_in_new_tab' => ['required', 'boolean'],
            'enabled' => ['required', 'boolean'],
        ]);

        $data['menu_id'] = $menu->id;
        $data['sort_order'] = ($menu->items()
            ->where('parent_id', $data['parent_id'])
            ->max('sort_order') ?? 0) + 1;

        if (! empty($data['parent_id'])) {
            $parent = MenuItem::query()->findOrFail($data['parent_id']);
            $this->assertParentDepth($parent, 1);
        }

        MenuItem::query()->create($data);

        return redirect()->route('admin.menus.index')->with('success', 'Menu item added.');
    }

    public function updateItem(Request $request, Menu $menu, MenuItem $item)
    {
        $data = $request->validate([
            'label' => ['required', 'string', 'max:150'],
            'link_type' => ['required', Rule::in(['page', 'custom'])],
            'page_id' => ['nullable', 'integer', 'exists:pages,id', 'required_if:link_type,page'],
            'url' => ['nullable', 'string', 'max:255', 'required_if:link_type,custom', new SafeUrl],
            'parent_id' => [
                'nullable',
                'integer',
                Rule::exists('menu_items', 'id')->where('menu_id', $menu->id),
                Rule::notIn([$item->id]),
            ],
            'open_in_new_tab' => ['required', 'boolean'],
            'enabled' => ['required', 'boolean'],
        ]);

        if (! empty($data['parent_id'])) {
            $parent = MenuItem::query()->with('parent')->findOrFail($data['parent_id']);
            $this->assertParentDepth($parent, $this->subtreeHeight($item), $item);
        }

        $item->update($data);

        return redirect()->route('admin.menus.index')->with('success', 'Menu item updated.');
    }

    public function moveItem(Request $request, Menu $menu, MenuItem $item)
    {
        $data = $request->validate([
            'direction' => ['required', Rule::in(['up', 'down'])],
        ]);

        DB::transaction(function () use ($menu, $item, $data): void {
            $siblings = $menu->items()
                ->where('parent_id', $item->parent_id)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get();

            $index = $siblings->search(fn (MenuItem $sibling): bool => $sibling->is($item));
            $targetIndex = $data['direction'] === 'up' ? $index - 1 : $index + 1;

            if ($index === false || ! $siblings->has($targetIndex)) {
                return;
            }

            $siblings->forget($index);
            $siblings->splice($targetIndex, 0, [$item]);

            foreach ($siblings->values() as $position => $sibling) {
                $sibling->update(['sort_order' => $position + 1]);
            }
        });

        return redirect()->route('admin.menus.index')->with('success', 'Menu item order updated.');
    }

    public function destroyItem(Menu $menu, MenuItem $item)
    {
        $item->delete();

        return redirect()->route('admin.menus.index')->with('success', 'Menu item deleted.');
    }

    private function assertParentDepth(MenuItem $parent, int $subtreeHeight, ?MenuItem $item = null): void
    {
        $depth = 1;
        $ancestor = $parent;
        $visited = [];

        while ($ancestor !== null) {
            if ($item !== null && $ancestor->is($item)) {
                throw ValidationException::withMessages([
                    'parent_id' => 'A menu item cannot be nested beneath itself or one of its descendants.',
                ]);
            }

            if (isset($visited[$ancestor->id])) {
                throw ValidationException::withMessages([
                    'parent_id' => 'The selected parent creates a circular menu structure.',
                ]);
            }

            $visited[$ancestor->id] = true;
            $depth++;
            $ancestor = $ancestor->parent;
        }

        if ($depth + $subtreeHeight - 1 > 3) {
            throw ValidationException::withMessages([
                'parent_id' => 'Menu nesting is limited to three levels.',
            ]);
        }
    }

    private function subtreeHeight(MenuItem $item): int
    {
        $children = $item->children()->get();

        if ($children->isEmpty()) {
            return 1;
        }

        return 1 + $children->max(fn (MenuItem $child): int => $this->subtreeHeight($child));
    }
}
