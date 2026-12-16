import { Link, router, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Input } from '../../../Components/UI/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { Archive, BookOpen, Pencil, Plus, Search, Trash2 } from 'lucide-react';

const statusDetails = {
    draft: { label: 'Draft', variant: 'warning' },
    published: { label: 'Published', variant: 'success' },
    archived: { label: 'Archived', variant: 'destructive' },
};

export default function Index({ posts, filters, canCreate, canDelete }) {
    const form = useForm({
        search: filters.search || '',
        status: filters.status || '',
    });
    const [selectedPostIds, setSelectedPostIds] = useState([]);
    const [isArchiving, setIsArchiving] = useState(false);
    const [bulkError, setBulkError] = useState('');
    const visiblePostIds = posts.data.map((post) => post.id);
    const visiblePostKey = visiblePostIds.join(',');

    useEffect(() => {
        setSelectedPostIds([]);
        setBulkError('');
    }, [visiblePostKey]);

    const allPostsSelected = visiblePostIds.length > 0 && selectedPostIds.length === visiblePostIds.length;
    const somePostsSelected = selectedPostIds.length > 0 && !allPostsSelected;

    function search(event) {
        event.preventDefault();
        router.get('/admin/posts', form.data, { preserveState: true, preserveScroll: true });
    }

    function togglePostSelection(postId, selected) {
        setBulkError('');
        setSelectedPostIds((current) => selected
            ? [...new Set([...current, postId])]
            : current.filter((id) => id !== postId));
    }

    function togglePageSelection(selected) {
        setBulkError('');
        setSelectedPostIds(selected ? visiblePostIds : []);
    }

    function archiveSelectedPosts() {
        const selectedCount = selectedPostIds.length;
        const postLabel = selectedCount === 1 ? 'post' : 'posts';

        if (selectedCount === 0 || !window.confirm(`Archive ${selectedCount} selected ${postLabel}? They will be removed from this list.`)) {
            return;
        }

        setBulkError('');
        router.post('/admin/posts/bulk-archive', { post_ids: selectedPostIds }, {
            preserveScroll: true,
            onStart: () => setIsArchiving(true),
            onSuccess: () => {
                setSelectedPostIds([]);
                setBulkError('');
            },
            onError: (errors) => setBulkError(Object.values(errors)[0] || 'Unable to archive the selected posts.'),
            onFinish: () => setIsArchiving(false),
        });
    }

    function archivePost(post) {
        if (window.confirm(`Archive "${post.title}"?`)) {
            router.delete(`/admin/posts/${post.id}`);
        }
    }

    return (
        <AdminLayout title="Posts">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Publishing</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">Posts</h1>
                    <p className="mt-1 text-sm text-slate-500">Write, organize, and publish articles for your website.</p>
                </div>
                {canCreate && (
                    <Button asChild>
                        <Link href="/admin/posts/create"><Plus className="h-4 w-4" aria-hidden="true" /> New post</Link>
                    </Button>
                )}
            </div>

            <Card>
                <CardHeader className="gap-4 border-b border-slate-100 md:flex-row md:items-center md:justify-between">
                    <div>
                        <CardTitle>All posts</CardTitle>
                        <CardDescription className="mt-1">{posts.total} article{posts.total === 1 ? '' : 's'} in your library</CardDescription>
                    </div>
                    <form onSubmit={search} className="flex flex-col gap-2 sm:flex-row">
                        <Input
                            aria-label="Search posts"
                            value={form.data.search}
                            onChange={(event) => form.setData('search', event.target.value)}
                            placeholder="Search title or slug"
                            className="sm:w-56"
                        />
                        <Select
                            value={form.data.status || 'all'}
                            onValueChange={(value) => form.setData('status', value === 'all' ? '' : value)}
                        >
                            <SelectTrigger aria-label="Filter by status" className="sm:w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All statuses</SelectItem>
                                <SelectItem value="draft">Draft</SelectItem>
                                <SelectItem value="published">Published</SelectItem>
                                <SelectItem value="archived">Archived</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button type="submit" variant="secondary"><Search className="h-4 w-4" aria-hidden="true" /> Search</Button>
                    </form>
                </CardHeader>
                <CardContent className="p-0">
                    {posts.data.length === 0 ? (
                        <div className="grid min-h-72 place-items-center px-6 text-center">
                            <div>
                                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-500">
                                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <p className="mt-4 font-semibold text-slate-900">No posts found</p>
                                <p className="mt-1 text-sm text-slate-500">Create an article or adjust your search filters.</p>
                            </div>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    {canDelete && (
                                        <TableHead className="w-12">
                                            <Checkbox
                                                aria-label="Select all posts on this page"
                                                checked={allPostsSelected ? true : somePostsSelected ? 'indeterminate' : false}
                                                disabled={isArchiving}
                                                onCheckedChange={togglePageSelection}
                                            />
                                        </TableHead>
                                    )}
                                    <TableHead>Title</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Updated</TableHead>
                                    <TableHead className="w-24 text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {canDelete && selectedPostIds.length > 0 && (
                                    <TableRow className="bg-blue-50/70 hover:bg-blue-50/70">
                                        <TableCell colSpan={6} className="border-b border-blue-100">
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                                <div>
                                                    <p role="status" className="text-sm font-medium text-slate-700">
                                                        {selectedPostIds.length} post{selectedPostIds.length === 1 ? '' : 's'} selected on this page
                                                    </p>
                                                    {bulkError && <p role="alert" className="mt-1 text-sm font-medium text-red-700">{bulkError}</p>}
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    <Button type="button" size="sm" variant="destructive" disabled={isArchiving} onClick={archiveSelectedPosts}>
                                                        <Archive className="h-4 w-4" aria-hidden="true" />
                                                        {isArchiving ? 'Archiving...' : 'Archive selected'}
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="secondary"
                                                        disabled={isArchiving}
                                                        onClick={() => {
                                                            setSelectedPostIds([]);
                                                            setBulkError('');
                                                        }}
                                                    >
                                                        Clear selection
                                                    </Button>
                                                </div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )}
                                {posts.data.map((post) => {
                                    const status = statusDetails[post.status] || statusDetails.draft;

                                    return (
                                        <TableRow key={post.id}>
                                            {canDelete && (
                                                <TableCell>
                                                    <Checkbox
                                                        aria-label={`Select ${post.title}`}
                                                        checked={selectedPostIds.includes(post.id)}
                                                        disabled={isArchiving}
                                                        onCheckedChange={(checked) => togglePostSelection(post.id, checked)}
                                                    />
                                                </TableCell>
                                            )}
                                            <TableCell>
                                                <Link href={`/admin/posts/${post.id}/edit`} className="font-semibold text-slate-900 hover:text-blue-700">
                                                    {post.title}
                                                </Link>
                                                <p className="mt-1 text-xs text-slate-500">/{post.slug}</p>
                                            </TableCell>
                                            <TableCell className="text-slate-600">{post.category?.name || 'Uncategorized'}</TableCell>
                                            <TableCell><Badge variant={status.variant}>{status.label}</Badge></TableCell>
                                            <TableCell className="text-sm text-slate-500">{new Date(post.updated_at).toLocaleDateString()}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-1">
                                                    <Button asChild variant="ghost" size="icon" aria-label={`Edit ${post.title}`}>
                                                        <Link href={`/admin/posts/${post.id}/edit`}><Pencil className="h-4 w-4" aria-hidden="true" /></Link>
                                                    </Button>
                                                    {canDelete && (
                                                        <Button type="button" variant="ghost" size="icon" aria-label={`Archive ${post.title}`} onClick={() => archivePost(post)}>
                                                            <Trash2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
                {posts.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-4">
                        {posts.links.map((link, index) => (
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
