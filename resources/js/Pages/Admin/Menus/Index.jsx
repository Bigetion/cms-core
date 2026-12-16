import { router, useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Button } from '../../../Components/UI/button';
import { Badge } from '../../../Components/UI/badge';
import { Plus, Network, Link2, ExternalLink, Trash2, ChevronDown, ChevronUp, Save } from 'lucide-react';

function flattenItems(items, depth = 0) {
    return items.flatMap((item) => [
        { ...item, depth },
        ...flattenItems(item.children || [], depth + 1),
    ]);
}

function FieldError({ children }) {
    return children ? <p className="text-xs font-medium text-red-600">{children}</p> : null;
}

function MenuSettingsEditor({ menu }) {
    const form = useForm({
        name: menu.name,
        location: menu.location,
        enabled: menu.enabled,
    });

    function submit(event) {
        event.preventDefault();
        form.put(`/admin/menus/${menu.id}`);
    }

    return (
        <details className="mt-4 rounded-lg border border-slate-200 bg-slate-50">
            <summary className="cursor-pointer px-3 py-2 text-sm font-semibold text-slate-700">Edit menu settings</summary>
            <form className="grid gap-3 border-t border-slate-200 p-3 sm:grid-cols-2" onSubmit={submit}>
                <div className="space-y-1.5">
                    <Label htmlFor={`menu-name-${menu.id}`}>Name</Label>
                    <Input id={`menu-name-${menu.id}`} value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                    <FieldError>{form.errors.name}</FieldError>
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor={`menu-location-${menu.id}`}>Location</Label>
                    <Input id={`menu-location-${menu.id}`} value={form.data.location} onChange={(event) => form.setData('location', event.target.value)} />
                    <FieldError>{form.errors.location}</FieldError>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
                    <Checkbox id={`menu-enabled-${menu.id}`} checked={form.data.enabled} onCheckedChange={(checked) => form.setData('enabled', checked === true)} />
                    <Label htmlFor={`menu-enabled-${menu.id}`}>Menu location is enabled</Label>
                </div>
                <div className="sm:col-span-2">
                    <Button type="submit" size="sm" disabled={form.processing}>
                        <Save aria-hidden="true" className="h-4 w-4" /> Save menu
                    </Button>
                </div>
            </form>
        </details>
    );
}

function MenuItemEditor({ menu, item, siblings, menuItems, pages, onDelete, onMove }) {
    const descendants = new Set(flattenItems([item]).map((candidate) => candidate.id));
    const parentOptions = flattenItems(menuItems)
        .filter((candidate) => candidate.menu_id === menu.id && ! descendants.has(candidate.id))
        .filter((candidate) => candidate.depth < 2);
    const form = useForm({
        label: item.label,
        link_type: item.link_type,
        page_id: item.page_id || '',
        url: item.url || '',
        parent_id: item.parent_id || '',
        open_in_new_tab: item.open_in_new_tab,
        enabled: item.enabled,
    });

    function submit(event) {
        event.preventDefault();
        form.patch(`/admin/menus/${menu.id}/items/${item.id}`);
    }

    return (
        <details className="rounded-xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-3 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">{item.label}</span>
                <Badge variant={item.enabled ? 'success' : 'secondary'}>{item.enabled ? 'Enabled' : 'Disabled'}</Badge>
                <Badge variant="secondary">{item.link_type === 'page' ? 'Page' : 'Custom link'}</Badge>
                <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400" />
            </summary>
            <form className="space-y-4 border-t border-slate-100 p-4" onSubmit={submit}>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                        <Label htmlFor={`item-label-${item.id}`}>Label</Label>
                        <Input id={`item-label-${item.id}`} value={form.data.label} onChange={(event) => form.setData('label', event.target.value)} />
                        <FieldError>{form.errors.label}</FieldError>
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor={`item-type-${item.id}`}>Link type</Label>
                        <Select value={form.data.link_type} onValueChange={(value) => form.setData('link_type', value)}>
                            <SelectTrigger id={`item-type-${item.id}`}><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="page">Internal page</SelectItem>
                                <SelectItem value="custom">Custom URL</SelectItem>
                            </SelectContent>
                        </Select>
                        <FieldError>{form.errors.link_type}</FieldError>
                    </div>
                    {form.data.link_type === 'page' ? (
                        <div className="space-y-1.5">
                            <Label htmlFor={`item-page-${item.id}`}>Page</Label>
                            <Select
                                value={form.data.page_id ? String(form.data.page_id) : 'none'}
                                onValueChange={(value) => form.setData('page_id', value === 'none' ? '' : value)}
                            >
                                <SelectTrigger id={`item-page-${item.id}`}><SelectValue placeholder="Select page" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">Select page</SelectItem>
                                    {pages.map((page) => <SelectItem key={page.id} value={String(page.id)}>{page.title}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FieldError>{form.errors.page_id}</FieldError>
                        </div>
                    ) : (
                        <div className="space-y-1.5">
                            <Label htmlFor={`item-url-${item.id}`}>URL</Label>
                            <Input id={`item-url-${item.id}`} value={form.data.url} onChange={(event) => form.setData('url', event.target.value)} placeholder="/blog or https://" />
                            <FieldError>{form.errors.url}</FieldError>
                        </div>
                    )}
                    <div className="space-y-1.5">
                        <Label htmlFor={`item-parent-${item.id}`}>Parent item</Label>
                        <Select
                            value={form.data.parent_id ? String(form.data.parent_id) : 'top'}
                            onValueChange={(value) => form.setData('parent_id', value === 'top' ? '' : value)}
                        >
                            <SelectTrigger id={`item-parent-${item.id}`}><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="top">Top level</SelectItem>
                                {parentOptions.map((parent) => (
                                    <SelectItem key={parent.id} value={String(parent.id)}>{'— '.repeat(parent.depth)}{parent.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FieldError>{form.errors.parent_id}</FieldError>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Checkbox id={`item-enabled-${item.id}`} checked={form.data.enabled} onCheckedChange={(checked) => form.setData('enabled', checked === true)} />
                        <Label htmlFor={`item-enabled-${item.id}`}>Enabled</Label>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Checkbox id={`item-new-tab-${item.id}`} checked={form.data.open_in_new_tab} onCheckedChange={(checked) => form.setData('open_in_new_tab', checked === true)} />
                        <Label htmlFor={`item-new-tab-${item.id}`}>Open in new tab</Label>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-1">
                        <Button type="button" variant="secondary" size="icon" aria-label={`Move ${item.label} up`} disabled={siblings[0]?.id === item.id} onClick={() => onMove(menu, item, 'up')}>
                            <ChevronUp aria-hidden="true" className="h-4 w-4" />
                        </Button>
                        <Button type="button" variant="secondary" size="icon" aria-label={`Move ${item.label} down`} disabled={siblings[siblings.length - 1]?.id === item.id} onClick={() => onMove(menu, item, 'down')}>
                            <ChevronDown aria-hidden="true" className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button type="button" variant="ghost" size="sm" onClick={() => onDelete(menu, item)}>
                            <Trash2 aria-hidden="true" className="h-4 w-4 text-red-600" /> Delete
                        </Button>
                        <Button type="submit" size="sm" disabled={form.processing}>
                            <Save aria-hidden="true" className="h-4 w-4" /> Save item
                        </Button>
                    </div>
                </div>
            </form>
        </details>
    );
}

function MenuTree({ menu, items, menuItems, pages, onDelete, onMove }) {
    return (
        <div className="space-y-2">
            {items.map((item) => (
                <div key={item.id} className={item.parent_id ? 'ml-5 border-l-2 border-slate-100 pl-3' : ''}>
                    <MenuItemEditor
                        menu={menu}
                        item={item}
                        siblings={items}
                        menuItems={menuItems}
                        pages={pages}
                        onDelete={onDelete}
                        onMove={onMove}
                    />
                    {item.children?.length > 0 && (
                        <div className="mt-2">
                            <MenuTree menu={menu} items={item.children} menuItems={menuItems} pages={pages} onDelete={onDelete} onMove={onMove} />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function Index({ menus, pages, menuItems }) {
    const menuForm = useForm({
        name: '',
        location: '',
        enabled: true,
    });
    const itemForm = useForm({
        menu_id: menus[0]?.id || '',
        label: '',
        link_type: 'page',
        page_id: '',
        url: '',
        parent_id: '',
        open_in_new_tab: false,
        enabled: true,
    });

    useEffect(() => {
        if (! itemForm.data.menu_id && menus[0]?.id) {
            itemForm.setData('menu_id', menus[0].id);
        }
    }, [menus]);

    const selectedMenuItems = menuItems.filter((item) => String(item.menu_id) === String(itemForm.data.menu_id));
    const createParentOptions = flattenItems(selectedMenuItems).filter((item) => item.depth < 2);

    function submitMenu(event) {
        event.preventDefault();
        menuForm.post('/admin/menus', { onSuccess: () => menuForm.reset() });
    }

    function submitItem(event) {
        event.preventDefault();
        itemForm.post(`/admin/menus/${itemForm.data.menu_id}/items`, {
            onSuccess: () => itemForm.reset('label', 'link_type', 'page_id', 'url', 'parent_id', 'open_in_new_tab', 'enabled'),
        });
    }

    function deleteMenu(menu) {
        if (window.confirm(`Delete ${menu.name}?`)) {
            router.delete(`/admin/menus/${menu.id}`);
        }
    }

    function deleteItem(menu, item) {
        if (window.confirm(`Delete ${item.label}?`)) {
            router.delete(`/admin/menus/${menu.id}/items/${item.id}`);
        }
    }

    function moveItem(menu, item, direction) {
        router.patch(`/admin/menus/${menu.id}/items/${item.id}/move`, { direction });
    }

    return (
        <AdminLayout title="Navigation Menus">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Structure</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Navigation Menus</h1>
                <p className="mt-1 text-sm text-slate-500">Manage menu locations, nested links, and the public website header.</p>
            </div>
            <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700"><Network aria-hidden="true" className="h-4 w-4" /></span>
                                <div>
                                    <CardTitle>Create menu</CardTitle>
                                    <CardDescription>Add a public menu location.</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4" onSubmit={submitMenu}>
                                <div className="space-y-2">
                                    <Label htmlFor="menu-name">Name</Label>
                                    <Input id="menu-name" value={menuForm.data.name} onChange={(event) => menuForm.setData('name', event.target.value)} placeholder="Header Navigation" />
                                    <FieldError>{menuForm.errors.name}</FieldError>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="menu-location">Location</Label>
                                    <Input id="menu-location" value={menuForm.data.location} onChange={(event) => menuForm.setData('location', event.target.value)} placeholder="header" />
                                    <FieldError>{menuForm.errors.location}</FieldError>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-700">
                                    <Checkbox id="new-menu-enabled" checked={menuForm.data.enabled} onCheckedChange={(checked) => menuForm.setData('enabled', checked === true)} />
                                    <Label htmlFor="new-menu-enabled">Enabled</Label>
                                </div>
                                <Button type="submit" className="w-full" disabled={menuForm.processing}>
                                    <Plus aria-hidden="true" className="h-4 w-4" /> Create menu
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Add menu item</CardTitle>
                            <CardDescription>Connect a page or a safe custom URL.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4" onSubmit={submitItem}>
                                <div className="space-y-2">
                                    <Label htmlFor="item-menu">Menu</Label>
                                    <Select
                                        value={itemForm.data.menu_id ? String(itemForm.data.menu_id) : ''}
                                        onValueChange={(value) => itemForm.setData({ ...itemForm.data, menu_id: value, parent_id: '' })}
                                        disabled={menus.length === 0}
                                    >
                                        <SelectTrigger id="item-menu"><SelectValue placeholder="Select menu" /></SelectTrigger>
                                        <SelectContent>
                                            {menus.map((menu) => <SelectItem key={menu.id} value={String(menu.id)}>{menu.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="item-label">Label</Label>
                                    <Input id="item-label" value={itemForm.data.label} onChange={(event) => itemForm.setData('label', event.target.value)} placeholder="About" />
                                    <FieldError>{itemForm.errors.label}</FieldError>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="item-link-type">Link type</Label>
                                    <Select value={itemForm.data.link_type} onValueChange={(value) => itemForm.setData('link_type', value)}>
                                        <SelectTrigger id="item-link-type"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="page">Internal page</SelectItem>
                                            <SelectItem value="custom">Custom URL</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {itemForm.data.link_type === 'page' ? (
                                    <div className="space-y-2">
                                        <Label htmlFor="item-page">Page</Label>
                                        <Select
                                            value={itemForm.data.page_id ? String(itemForm.data.page_id) : 'none'}
                                            onValueChange={(value) => itemForm.setData('page_id', value === 'none' ? '' : value)}
                                        >
                                            <SelectTrigger id="item-page"><SelectValue placeholder="Select page" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="none">Select page</SelectItem>
                                                {pages.map((page) => <SelectItem key={page.id} value={String(page.id)}>{page.title}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FieldError>{itemForm.errors.page_id}</FieldError>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Label htmlFor="item-url">URL</Label>
                                        <Input id="item-url" value={itemForm.data.url} onChange={(event) => itemForm.setData('url', event.target.value)} placeholder="/blog or https://" />
                                        <FieldError>{itemForm.errors.url}</FieldError>
                                    </div>
                                )}
                                <div className="space-y-2">
                                    <Label htmlFor="item-parent">Parent item</Label>
                                    <Select
                                        value={itemForm.data.parent_id ? String(itemForm.data.parent_id) : 'top'}
                                        onValueChange={(value) => itemForm.setData('parent_id', value === 'top' ? '' : value)}
                                    >
                                        <SelectTrigger id="item-parent"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="top">Top level</SelectItem>
                                            {createParentOptions.map((item) => <SelectItem key={item.id} value={String(item.id)}>{'— '.repeat(item.depth)}{item.label}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FieldError>{itemForm.errors.parent_id}</FieldError>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-slate-700">
                                        <Checkbox id="item-open-new-tab" checked={itemForm.data.open_in_new_tab} onCheckedChange={(checked) => itemForm.setData('open_in_new_tab', checked === true)} />
                                        <Label htmlFor="item-open-new-tab">Open in new tab</Label>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-700">
                                        <Checkbox id="item-enabled" checked={itemForm.data.enabled} onCheckedChange={(checked) => itemForm.setData('enabled', checked === true)} />
                                        <Label htmlFor="item-enabled">Enabled</Label>
                                    </div>
                                </div>
                                <Button type="submit" variant="secondary" className="w-full" disabled={itemForm.processing || ! itemForm.data.menu_id}>
                                    <Link2 aria-hidden="true" className="h-4 w-4" /> Add item
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <Card className="min-h-[420px]">
                    <CardHeader className="border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Configured menus</CardTitle>
                                <CardDescription>{menus.length} menu{menus.length === 1 ? '' : 's'} configured</CardDescription>
                            </div>
                            <ExternalLink aria-hidden="true" className="h-4 w-4 text-slate-400" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {menus.length === 0 ? (
                            <div className="grid min-h-[330px] place-items-center px-6 text-center">
                                <div>
                                    <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-500"><Network aria-hidden="true" className="h-5 w-5" /></span>
                                    <p className="mt-4 font-semibold text-slate-900">No menus yet</p>
                                    <p className="mt-1 text-sm text-slate-500">Create the first public menu location.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {menus.map((menu) => (
                                    <article key={menu.id} className="p-5">
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h3 className="font-semibold text-slate-950">{menu.name}</h3>
                                                    <Badge variant={menu.enabled ? 'success' : 'secondary'}>{menu.enabled ? 'Enabled' : 'Disabled'}</Badge>
                                                </div>
                                                <code className="mt-1 block text-xs text-slate-500">{menu.location}</code>
                                            </div>
                                            <Button variant="ghost" size="icon" type="button" aria-label={`Delete ${menu.name}`} onClick={() => deleteMenu(menu)}>
                                                <Trash2 aria-hidden="true" className="h-4 w-4 text-red-600" />
                                            </Button>
                                        </div>
                                        <MenuSettingsEditor menu={menu} />
                                        <div className="mt-4">
                                            {menu.items.length === 0 ? (
                                                <p className="rounded-lg border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-500">No items in this menu.</p>
                                            ) : (
                                                <MenuTree menu={menu} items={menu.items} menuItems={menuItems} pages={pages} onDelete={deleteItem} onMove={moveItem} />
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
