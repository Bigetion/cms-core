import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Textarea } from '../../../Components/UI/textarea';
import RichTextEditor from '../../../Components/UI/rich-text-editor-lazy';
import { DateTimePicker } from '../../../Components/UI/datetime-picker';
import { ArrowLeft, FileText, Save, Search, Trash2 } from 'lucide-react';

const statusDetails = {
    draft: { label: 'Draft', variant: 'warning' },
    published: { label: 'Published', variant: 'success' },
    archived: { label: 'Archived', variant: 'destructive' },
};

export default function Edit({ post, categories, tags, media, canPublish, canDelete }) {
    const form = useForm({
        title: post?.title || '',
        slug: post?.slug || '',
        excerpt: post?.excerpt || '',
        content: post?.content || '',
        category_id: post?.category_id || '',
        tag_ids: post?.tag_ids || [],
        featured_media_id: post?.featured_media_id || '',
        status: post?.status || 'draft',
        published_at: post?.published_at || '',
        seo_title: post?.seo_title || '',
        seo_description: post?.seo_description || '',
        canonical_url: post?.canonical_url || '',
        robots_index: post?.robots_index ?? true,
        robots_follow: post?.robots_follow ?? true,
        comments_enabled: post?.comments_enabled ?? true,
    });

    function submit(event) {
        event.preventDefault();
        if (post) {
            form.put(`/admin/posts/${post.id}`);
        } else {
            form.post('/admin/posts');
        }
    }

    function archivePost() {
        if (post && window.confirm(`Archive "${post.title}"?`)) {
            router.delete(`/admin/posts/${post.id}`);
        }
    }

    function toggleTag(tagId, checked) {
        const selected = form.data.tag_ids.map(Number);
        form.setData('tag_ids', checked
            ? [...new Set([...selected, tagId])]
            : selected.filter((id) => id !== tagId));
    }

    const status = statusDetails[form.data.status] || statusDetails.draft;

    return (
        <AdminLayout title={post ? 'Edit post' : 'Create post'}>
            <div className="sticky top-16 z-20 -mx-4 mb-6 border-b border-slate-200 bg-slate-50/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                        <Link href="/admin/posts" className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            All posts
                        </Link>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="truncate text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                                {form.data.title || (post ? 'Untitled post' : 'Create post')}
                            </h1>
                            {post && <Badge variant={status.variant}>{status.label}</Badge>}
                        </div>
                        <p className="mt-1 truncate text-sm text-slate-500">
                            {post ? `/berita/${form.data.slug || post.slug}` : 'Write a new news post for your website.'}
                        </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        {post && canDelete && (
                            <Button type="button" variant="secondary" onClick={archivePost}>
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                                Archive
                            </Button>
                        )}
                        <Button type="submit" form="post-editor-form" disabled={form.processing}>
                            <Save className="h-4 w-4" aria-hidden="true" />
                            {form.processing ? 'Saving…' : post ? 'Save changes' : 'Create post'}
                        </Button>
                    </div>
                </div>
            </div>

            <form id="post-editor-form" onSubmit={submit}>
                <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                    <div className="min-w-0 space-y-6">
                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700">
                                        <FileText className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <CardTitle>Article content</CardTitle>
                                        <CardDescription>Write a clear headline, summary, and article body.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-5 p-6">
                                <div className="space-y-2">
                                    <Label htmlFor="post-title">Title <span className="text-red-600">*</span></Label>
                                    <Input
                                        id="post-title"
                                        value={form.data.title}
                                        onChange={(event) => form.setData('title', event.target.value)}
                                        aria-invalid={Boolean(form.errors.title)}
                                        aria-describedby={form.errors.title ? 'post-title-error' : undefined}
                                        placeholder="e.g. A practical guide to home security"
                                    />
                                    {form.errors.title && <p id="post-title-error" className="text-sm text-red-600">{form.errors.title}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="post-slug">URL slug</Label>
                                    <div className="flex min-w-0 items-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                                        <span className="shrink-0 border-r border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500">/berita/</span>
                                        <Input
                                            id="post-slug"
                                            className="min-w-0 border-0 shadow-none focus-visible:ring-0"
                                            value={form.data.slug}
                                            onChange={(event) => form.setData('slug', event.target.value)}
                                            placeholder="generated-from-title"
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500">Leave blank to generate a unique slug from the title.</p>
                                    {form.errors.slug && <p className="text-sm text-red-600">{form.errors.slug}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="post-excerpt">Excerpt</Label>
                                    <Textarea
                                        id="post-excerpt"
                                        value={form.data.excerpt}
                                        onChange={(event) => form.setData('excerpt', event.target.value)}
                                        placeholder="A short summary for article cards and search previews."
                                    />
                                    {form.errors.excerpt && <p className="text-sm text-red-600">{form.errors.excerpt}</p>}
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-4">
                                        <Label htmlFor="post-content">Article body <span className="text-red-600">*</span></Label>
                                        <span className="text-xs text-slate-500">Rich text</span>
                                    </div>
                                    <RichTextEditor
                                        id="post-content"
                                        value={form.data.content}
                                        onChange={(content) => form.setData('content', content)}
                                        ariaLabel="Article body"
                                        describedBy={form.errors.content ? 'post-content-error' : undefined}
                                        invalid={Boolean(form.errors.content)}
                                        required
                                        placeholder="Write the article…"
                                    />
                                    <p className="text-xs text-slate-500">Use the toolbar to format headings, lists, quotes, and links.</p>
                                    {form.errors.content && <p id="post-content-error" className="text-sm text-red-600">{form.errors.content}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle>Search appearance</CardTitle>
                                <CardDescription>Set how this article appears in search results.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-5 p-6">
                                <div className="space-y-2">
                                    <Label htmlFor="post-seo-title">SEO title</Label>
                                    <Input id="post-seo-title" value={form.data.seo_title} onChange={(event) => form.setData('seo_title', event.target.value)} />
                                    {form.errors.seo_title && <p className="text-sm text-red-600">{form.errors.seo_title}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="post-seo-description">SEO description</Label>
                                    <Textarea id="post-seo-description" value={form.data.seo_description} onChange={(event) => form.setData('seo_description', event.target.value)} />
                                    {form.errors.seo_description && <p className="text-sm text-red-600">{form.errors.seo_description}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="post-canonical-url">Canonical URL</Label>
                                    <Input id="post-canonical-url" type="url" value={form.data.canonical_url} onChange={(event) => form.setData('canonical_url', event.target.value)} placeholder="https://example.com/berita/article" />
                                    {form.errors.canonical_url && <p className="text-sm text-red-600">{form.errors.canonical_url}</p>}
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <label className="flex items-center gap-2 text-sm text-slate-700">
                                        <Checkbox checked={form.data.robots_index} onCheckedChange={(checked) => form.setData('robots_index', checked === true)} />
                                        Allow search indexing
                                    </label>
                                    <label className="flex items-center gap-2 text-sm text-slate-700">
                                        <Checkbox checked={form.data.robots_follow} onCheckedChange={(checked) => form.setData('robots_follow', checked === true)} />
                                        Allow link following
                                    </label>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <aside className="space-y-6">
                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle>Publishing</CardTitle>
                                <CardDescription>Choose status and publication time.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 p-5">
                                <div className="space-y-2">
                                    <Label htmlFor="post-status">Status</Label>
                                    <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                                        <SelectTrigger id="post-status"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">Draft</SelectItem>
                                            {canPublish && <SelectItem value="published">Published</SelectItem>}
                                            {canPublish && <SelectItem value="archived">Archived</SelectItem>}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.status && <p className="text-sm text-red-600">{form.errors.status}</p>}
                                </div>
                                {canPublish && form.data.status === 'published' && (
                                    <div className="space-y-2">
                                        <Label htmlFor="post-published-at">Publish date and time</Label>
                                        <DateTimePicker id="post-published-at" value={form.data.published_at} onChange={(value) => form.setData('published_at', value)} />
                                        <p className="text-xs leading-5 text-slate-500">A future time schedules the article. It will appear publicly when that time arrives.</p>
                                        {form.errors.published_at && <p className="text-sm text-red-600">{form.errors.published_at}</p>}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle>Discussion</CardTitle>
                                <CardDescription>Choose whether readers can leave comments.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-5">
                                <label className="flex items-start gap-3 text-sm text-slate-700">
                                    <Checkbox checked={form.data.comments_enabled} onCheckedChange={(checked) => form.setData('comments_enabled', checked === true)} />
                                    <span>
                                        <span className="block font-medium">Allow comments</span>
                                        <span className="mt-1 block leading-5 text-slate-500">New comments are held for moderator review before they appear publicly.</span>
                                    </span>
                                </label>
                                {form.errors.comments_enabled && <p className="mt-2 text-sm text-red-600">{form.errors.comments_enabled}</p>}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle>Organization</CardTitle>
                                <CardDescription>Help readers browse related content.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-5 p-5">
                                <div className="space-y-2">
                                    <Label htmlFor="post-category">Category</Label>
                                    <Select
                                        value={form.data.category_id ? String(form.data.category_id) : 'uncategorized'}
                                        onValueChange={(value) => form.setData('category_id', value === 'uncategorized' ? '' : value)}
                                    >
                                        <SelectTrigger id="post-category"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="uncategorized">Uncategorized</SelectItem>
                                            {categories.map((category) => <SelectItem key={category.id} value={String(category.id)}>{category.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    {form.errors.category_id && <p className="text-sm text-red-600">{form.errors.category_id}</p>}
                                </div>
                                <fieldset className="space-y-2">
                                    <legend className="text-sm font-medium text-slate-700">Tags</legend>
                                    {tags.length ? (
                                        <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border border-slate-200 p-3">
                                            {tags.map((tag) => (
                                                <label key={tag.id} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                                                    <Checkbox
                                                        checked={form.data.tag_ids.map(Number).includes(tag.id)}
                                                        onCheckedChange={(checked) => toggleTag(tag.id, checked === true)}
                                                    />
                                                    {tag.name}
                                                </label>
                                            ))}
                                        </div>
                                    ) : <p className="text-sm text-slate-500">Create tags to organize posts.</p>}
                                    {form.errors.tag_ids && <p className="text-sm text-red-600">{form.errors.tag_ids}</p>}
                                </fieldset>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle>Featured image</CardTitle>
                                <CardDescription>Choose an image from the media library.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3 p-5">
                                <Select
                                    value={form.data.featured_media_id ? String(form.data.featured_media_id) : 'none'}
                                    onValueChange={(value) => form.setData('featured_media_id', value === 'none' ? '' : value)}
                                >
                                    <SelectTrigger id="post-featured-media" aria-label="Featured image">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">No featured image</SelectItem>
                                        {media.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                {form.errors.featured_media_id && <p className="text-sm text-red-600">{form.errors.featured_media_id}</p>}
                                {form.data.featured_media_id && media.find((item) => Number(item.id) === Number(form.data.featured_media_id)) && (
                                    <img
                                        src={media.find((item) => Number(item.id) === Number(form.data.featured_media_id)).url}
                                        alt=""
                                        className="aspect-video w-full rounded-lg border border-slate-200 object-cover"
                                    />
                                )}
                                <Button asChild variant="secondary" className="w-full">
                                    <Link href="/admin/media"><Search className="h-4 w-4" aria-hidden="true" /> Open media library</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </form>
        </AdminLayout>
    );
}
