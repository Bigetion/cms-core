import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { Textarea } from '../../../Components/UI/textarea';
import { Label } from '../../../Components/UI/label';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Button } from '../../../Components/UI/button';
import { Badge } from '../../../Components/UI/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { DateTimePicker } from '../../../Components/UI/datetime-picker';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { Plus, Trash2, PackageSearch, Pencil } from 'lucide-react';

export default function Index({ packages, categories }) {
    const [editing, setEditing] = useState(null);
    const form = useForm({
        category_id: categories[0]?.id || '',
        name: '',
        slug: '',
        tagline: '',
        description: '',
        camera_count: '',
        camera_type: '',
        recorder_type: '',
        storage: '',
        installation_included: true,
        remote_view_included: true,
        inclusions: '',
        base_price: '',
        promotional_price: '',
        promotion_starts_at: '',
        promotion_ends_at: '',
        price_display_mode: 'quote',
        featured: false,
        sort_order: 0,
        status: 'draft',
        seo_title: '',
        seo_description: '',
    });

    function submit(event) {
        event.preventDefault();
        const payload = {
            ...form.data,
            inclusions: typeof form.data.inclusions === 'string'
                ? form.data.inclusions.split('\n').map((item) => item.trim()).filter(Boolean)
                : form.data.inclusions,
        };

        if (editing) {
            router.put(`/admin/cctv-packages/${editing.id}`, payload, {
                preserveScroll: true,
                onSuccess: () => {
                    setEditing(null);
                    form.reset();
                },
            });
            return;
        }

        router.post('/admin/cctv-packages', payload, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    function startEditing(packageItem) {
        setEditing(packageItem);
        form.setData({
            category_id: packageItem.category_id || '',
            name: packageItem.name || '',
            slug: packageItem.slug || '',
            tagline: packageItem.tagline || '',
            description: packageItem.description || '',
            camera_count: packageItem.camera_count || '',
            camera_type: packageItem.camera_type || '',
            recorder_type: packageItem.recorder_type || '',
            storage: packageItem.storage || '',
            installation_included: Boolean(packageItem.installation_included),
            remote_view_included: Boolean(packageItem.remote_view_included),
            inclusions: (packageItem.inclusions || []).join('\n'),
            base_price: packageItem.base_price || '',
            promotional_price: packageItem.promotional_price || '',
            promotion_starts_at: packageItem.promotion_starts_at || '',
            promotion_ends_at: packageItem.promotion_ends_at || '',
            price_display_mode: packageItem.price_display_mode || 'quote',
            featured: Boolean(packageItem.featured),
            sort_order: packageItem.sort_order || 0,
            status: packageItem.status || 'draft',
            seo_title: packageItem.seo_title || '',
            seo_description: packageItem.seo_description || '',
        });
    }

    function removePackage(packageItem) {
        if (window.confirm(`Delete ${packageItem.name}?`)) {
            router.delete(`/admin/cctv-packages/${packageItem.id}`);
        }
    }

    function formatPrice(value) {
        return value ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value)) : '-';
    }

    return (
        <AdminLayout title="CCTV Packages">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Project Module</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">CCTV Packages</h1>
                <p className="mt-1 text-sm text-slate-500">Manage package catalog entries and publication status.</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-50 text-sky-700"><PackageSearch className="h-4 w-4" /></span>
                            <div>
                                <CardTitle>{editing ? 'Edit package' : 'Create package'}</CardTitle>
                                <CardDescription>{editing ? 'Update this catalog entry.' : 'Add a catalog entry.'}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={submit}>
                            <div className="space-y-2">
                                <Label htmlFor="package-name">Package name</Label>
                                <Input id="package-name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                                {form.errors.name && <p className="text-sm text-red-600">{form.errors.name}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="package-category">Category</Label>
                                <Select
                                    value={form.data.category_id ? String(form.data.category_id) : ''}
                                    onValueChange={(value) => form.setData('category_id', value)}
                                >
                                    <SelectTrigger id="package-category"><SelectValue placeholder="Select category" /></SelectTrigger>
                                    <SelectContent>
                                        {categories.map((category) => <SelectItem key={category.id} value={String(category.id)}>{category.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="package-tagline">Tagline</Label>
                                <Input id="package-tagline" value={form.data.tagline} onChange={(event) => form.setData('tagline', event.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="package-description">Description</Label>
                                <Textarea id="package-description" value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label htmlFor="camera-type">Camera type</Label>
                                    <Input id="camera-type" value={form.data.camera_type} onChange={(event) => form.setData('camera_type', event.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="recorder-type">Recorder</Label>
                                    <Input id="recorder-type" value={form.data.recorder_type} onChange={(event) => form.setData('recorder_type', event.target.value)} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="storage">Storage</Label>
                                <Input id="storage" value={form.data.storage} onChange={(event) => form.setData('storage', event.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="inclusions">Package inclusions (one per line)</Label>
                                <Textarea id="inclusions" value={form.data.inclusions} onChange={(event) => form.setData('inclusions', event.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label htmlFor="camera-count">Cameras</Label>
                                    <Input id="camera-count" type="number" min="1" value={form.data.camera_count} onChange={(event) => form.setData('camera_count', event.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="base-price">Base price</Label>
                                    <Input id="base-price" type="number" min="0" value={form.data.base_price} onChange={(event) => form.setData('base_price', event.target.value)} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label htmlFor="promotional-price">Promo price</Label>
                                    <Input id="promotional-price" type="number" min="0" value={form.data.promotional_price} onChange={(event) => form.setData('promotional_price', event.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="price-mode">Price mode</Label>
                                    <Select value={form.data.price_display_mode} onValueChange={(value) => form.setData('price_display_mode', value)}>
                                        <SelectTrigger id="price-mode"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="exact">Exact</SelectItem>
                                            <SelectItem value="starting">Starting</SelectItem>
                                            <SelectItem value="quote">Quote</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label htmlFor="promo-start">Promo starts</Label>
                                    <DateTimePicker id="promo-start" value={form.data.promotion_starts_at} onChange={(value) => form.setData('promotion_starts_at', value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="promo-end">Promo ends</Label>
                                    <DateTimePicker id="promo-end" value={form.data.promotion_ends_at} onChange={(value) => form.setData('promotion_ends_at', value)} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="package-status">Status</Label>
                                <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                                    <SelectTrigger id="package-status"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">Draft</SelectItem>
                                        <SelectItem value="published">Published</SelectItem>
                                        <SelectItem value="archived">Archived</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                <label className="flex items-center gap-2 text-sm text-slate-700">
                                    <Checkbox checked={form.data.installation_included} onCheckedChange={(checked) => form.setData('installation_included', checked)} />
                                    Installation included
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700">
                                    <Checkbox checked={form.data.featured} onCheckedChange={(checked) => form.setData('featured', checked)} />
                                    Featured
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700">
                                    <Checkbox checked={form.data.remote_view_included} onCheckedChange={(checked) => form.setData('remote_view_included', checked)} />
                                    Remote viewing
                                </label>
                            </div>
                            <div className="flex gap-2">
                                {editing && (
                                    <Button type="button" variant="secondary" className="flex-1" onClick={() => {
                                        setEditing(null);
                                        form.reset();
                                    }}>Cancel</Button>
                                )}
                                <Button type="submit" className="flex-1" disabled={form.processing}>
                                    {editing ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                    {editing ? 'Save changes' : 'Create package'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="border-b border-slate-100">
                        <CardTitle>Package catalog</CardTitle>
                        <CardDescription>{packages.data.length} package{packages.data.length === 1 ? '' : 's'} in this view</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Package</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-12"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {packages.data.map((packageItem) => (
                                    <TableRow key={packageItem.id}>
                                        <TableCell><span className="font-medium text-slate-900">{packageItem.name}</span></TableCell>
                                        <TableCell className="text-slate-500">{packageItem.category?.name || '-'}</TableCell>
                                        <TableCell className="text-slate-700">{formatPrice(packageItem.promotional_price || packageItem.base_price)}</TableCell>
                                        <TableCell><Badge variant={packageItem.status === 'published' ? 'success' : packageItem.status === 'draft' ? 'secondary' : 'destructive'}>{packageItem.status}</Badge></TableCell>
                                        <TableCell>
                                            <div className="flex items-center justify-end">
                                                <Button variant="ghost" size="icon" type="button" aria-label={`Edit ${packageItem.name}`} onClick={() => startEditing(packageItem)}>
                                                    <Pencil className="h-4 w-4 text-slate-600" />
                                                </Button>
                                                <Button variant="ghost" size="icon" type="button" aria-label={`Delete ${packageItem.name}`} onClick={() => removePackage(packageItem)}>
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
