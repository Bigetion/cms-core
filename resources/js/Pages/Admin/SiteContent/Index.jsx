import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { Layers3, Plus, Search, Trash2 } from 'lucide-react';

export default function Index({ items, types, filters }) {
    const filterForm = useForm({
        type: filters.type || '',
        search: filters.search || '',
        status: filters.status || '',
    });

    function applyFilters(event) {
        event.preventDefault();
        router.get('/admin/site-content', filterForm.data, { preserveState: true, preserveScroll: true });
    }

    function deleteItem(item) {
        if (window.confirm(`Move "${item.title}" to trash?`)) {
            router.delete(`/admin/site-content/${item.id}`);
        }
    }

    return (
        <AdminLayout title="Website Content">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Reusable modules</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">Website Content</h1>
                    <p className="mt-1 max-w-2xl text-sm text-slate-500">Manage services, staff and teachers, testimonials, announcements, and gallery entries in one place.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/site-content/create"><Plus aria-hidden="true" className="h-4 w-4" /> New content</Link>
                </Button>
            </div>

            <Card>
                <CardHeader className="gap-4 border-b border-slate-100 md:flex-row md:items-center md:justify-between">
                    <div>
                        <CardTitle>Content library</CardTitle>
                        <CardDescription className="mt-1">{items.total} item{items.total === 1 ? '' : 's'} in your library</CardDescription>
                    </div>
                    <form onSubmit={applyFilters} className="flex flex-col gap-2 sm:flex-row">
                        <Input
                            aria-label="Search website content"
                            value={filterForm.data.search}
                            onChange={(event) => filterForm.setData('search', event.target.value)}
                            placeholder="Search title or slug"
                            className="sm:w-52"
                        />
                        <Select
                            value={filterForm.data.type || 'all'}
                            onValueChange={(value) => filterForm.setData('type', value === 'all' ? '' : value)}
                        >
                            <SelectTrigger aria-label="Filter by content type" className="sm:w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All types</SelectItem>
                                {Object.entries(types).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select
                            value={filterForm.data.status || 'all'}
                            onValueChange={(value) => filterForm.setData('status', value === 'all' ? '' : value)}
                        >
                            <SelectTrigger aria-label="Filter by publication status" className="sm:w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All statuses</SelectItem>
                                <SelectItem value="draft">Draft</SelectItem>
                                <SelectItem value="published">Published</SelectItem>
                                <SelectItem value="archived">Archived</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button type="submit" variant="secondary"><Search aria-hidden="true" className="h-4 w-4" /> Filter</Button>
                    </form>
                </CardHeader>
                <CardContent className="p-0">
                    {items.data.length === 0 ? (
                        <div className="grid min-h-72 place-items-center px-6 text-center">
                            <div>
                                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-500">
                                    <Layers3 aria-hidden="true" className="h-5 w-5" />
                                </span>
                                <p className="mt-4 font-semibold text-slate-900">No content found</p>
                                <p className="mt-1 text-sm text-slate-500">Create a new item or change your filters.</p>
                                <Button asChild variant="secondary" className="mt-4">
                                    <Link href="/admin/site-content/create"><Plus aria-hidden="true" className="h-4 w-4" /> Create content</Link>
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Updated</TableHead>
                                    <TableHead className="w-24 text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.data.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="max-w-[360px]">
                                            <Link href={`/admin/site-content/${item.id}/edit`} className="truncate font-semibold text-slate-900 hover:text-blue-700">
                                                {item.title}
                                            </Link>
                                            <p className="mt-1 truncate text-xs text-slate-500">/{item.slug}</p>
                                        </TableCell>
                                        <TableCell><Badge variant="secondary">{types[item.type]}</Badge></TableCell>
                                        <TableCell>
                                            <Badge variant={item.status === 'published' ? 'success' : item.status === 'archived' ? 'destructive' : 'warning'}>
                                                {item.status}
                                            </Badge>
                                            {item.status === 'published' && item.published_at && new Date(item.published_at) > new Date() && (
                                                <p className="mt-1 text-xs text-slate-500">Scheduled</p>
                                            )}
                                        </TableCell>
                                        <TableCell className="whitespace-nowrap text-sm text-slate-500">
                                            {item.updated_at ? new Date(item.updated_at).toLocaleDateString() : '—'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-1">
                                                <Button asChild variant="ghost" size="icon" aria-label={`Edit ${item.title}`}>
                                                    <Link href={`/admin/site-content/${item.id}/edit`}><Layers3 aria-hidden="true" className="h-4 w-4" /></Link>
                                                </Button>
                                                <Button type="button" variant="ghost" size="icon" aria-label={`Move ${item.title} to trash`} onClick={() => deleteItem(item)}>
                                                    <Trash2 aria-hidden="true" className="h-4 w-4 text-slate-500" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
                {items.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-4">
                        {items.links.map((link, index) => (
                            <Button
                                key={`${link.label}-${index}`}
                                asChild={Boolean(link.url)}
                                variant={link.active ? 'default' : 'secondary'}
                                size="sm"
                                disabled={!link.url}
                            >
                                {link.url
                                    ? <Link href={link.url} preserveScroll>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</Link>
                                    : <span>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</span>}
                            </Button>
                        ))}
                    </div>
                )}
            </Card>
        </AdminLayout>
    );
}
