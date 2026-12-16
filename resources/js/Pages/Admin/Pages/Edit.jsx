import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import SectionEditor from '../../../Components/Sections/SectionEditor';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Textarea } from '../../../Components/UI/textarea';
import RichTextEditor from '../../../Components/UI/rich-text-editor-lazy';
import { ArrowLeft, Eye, FileText, Globe2, History, Save, ShieldCheck, Trash2 } from 'lucide-react';

const statusDetails = {
    draft: { label: 'Draft', variant: 'warning' },
    published: { label: 'Published', variant: 'success' },
    archived: { label: 'Archived', variant: 'destructive' },
};

export default function Edit({ page, sectionTypes, media = [] }) {
    const form = useForm({
        title: page?.title || '',
        slug: page?.slug || '',
        excerpt: page?.excerpt || '',
        content: page?.content || '',
        sections: page?.sections || [],
        featured_media_id: page?.featured_media_id || '',
        template: page?.template || 'default',
        status: page?.status || 'draft',
        published_at: page?.published_at || '',
        seo_title: page?.seo_title || '',
        seo_description: page?.seo_description || '',
        canonical_url: page?.canonical_url || '',
        og_title: page?.og_title || '',
        og_description: page?.og_description || '',
        og_media_id: page?.og_media_id || '',
        robots_index: page?.robots_index ?? true,
        robots_follow: page?.robots_follow ?? true,
    });

    function submit(event) {
        event.preventDefault();
        if (page) {
            form.put(`/admin/pages/${page.id}`);
        } else {
            form.post('/admin/pages');
        }
    }

    function removePage() {
        if (page && window.confirm(`Archive ${page.title}?`)) {
            router.delete(`/admin/pages/${page.id}`);
        }
    }

    const status = statusDetails[form.data.status] || statusDetails.draft;

    return (
        <AdminLayout title={page ? 'Edit page' : 'Create page'}>
            <div className="sticky top-16 z-20 -mx-4 mb-6 border-b border-slate-200 bg-slate-50/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                        <Link href="/admin/pages" className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            All pages
                        </Link>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="truncate text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
                                {form.data.title || (page ? 'Untitled page' : 'Create page')}
                            </h1>
                            {page && <Badge variant={status.variant}>{status.label}</Badge>}
                        </div>
                        <p className="mt-1 text-sm text-slate-500">
                            {page ? `/${form.data.slug || page.slug}` : 'Build and publish a new page.'}
                        </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        {page && (
                            <Button asChild variant="secondary">
                                <Link href={`/admin/pages/${page.id}/preview`} target="_blank">
                                    <Eye className="h-4 w-4" aria-hidden="true" />
                                    Preview
                                </Link>
                            </Button>
                        )}
                        <Button type="submit" form="page-editor-form" disabled={form.processing}>
                            <Save className="h-4 w-4" aria-hidden="true" />
                            {form.processing ? 'Saving…' : page ? 'Save changes' : 'Create page'}
                        </Button>
                    </div>
                </div>
            </div>

            <form id="page-editor-form" onSubmit={submit}>
                <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                    <div className="min-w-0 space-y-6">
                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700">
                                        <FileText className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <CardTitle>Page content</CardTitle>
                                        <CardDescription>Write the page title and content shown on your website.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-5 p-6">
                                <div className="space-y-2">
                                    <Label htmlFor="page-title">Title <span className="text-red-600">*</span></Label>
                                    <Input
                                        id="page-title"
                                        value={form.data.title}
                                        onChange={(event) => form.setData('title', event.target.value)}
                                        aria-invalid={Boolean(form.errors.title)}
                                        aria-describedby={form.errors.title ? 'page-title-error' : undefined}
                                        placeholder="e.g. About us"
                                    />
                                    {form.errors.title && <p id="page-title-error" className="text-sm text-red-600">{form.errors.title}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="page-slug">URL slug</Label>
                                    <div className="flex min-w-0 items-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                                        <span className="shrink-0 border-r border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500">/</span>
                                        <Input
                                            id="page-slug"
                                            className="min-w-0 border-0 shadow-none focus-visible:ring-0"
                                            value={form.data.slug}
                                            onChange={(event) => form.setData('slug', event.target.value)}
                                            placeholder="generated-from-title"
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500">Leave blank to generate it from the title.</p>
                                    {form.errors.slug && <p className="text-sm text-red-600">{form.errors.slug}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="page-excerpt">Excerpt</Label>
                                    <Textarea
                                        id="page-excerpt"
                                        className="min-h-24"
                                        value={form.data.excerpt}
                                        onChange={(event) => form.setData('excerpt', event.target.value)}
                                        placeholder="A short summary for page listings and search previews."
                                    />
                                    {form.errors.excerpt && <p className="text-sm text-red-600">{form.errors.excerpt}</p>}
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-4">
                                        <Label htmlFor="page-content">Page body</Label>
                                        <span className="text-xs text-slate-500">Rich text</span>
                                    </div>
                                    <RichTextEditor
                                        id="page-content"
                                        value={form.data.content}
                                        onChange={(content) => form.setData('content', content)}
                                        ariaLabel="Page body"
                                        describedBy={form.errors.content ? 'page-content-error' : undefined}
                                        invalid={Boolean(form.errors.content)}
                                        placeholder="Write the main content for this page…"
                                    />
                                    <p className="text-xs text-slate-500">Use the toolbar to format headings, lists, quotes, and links.</p>
                                    {form.errors.content && <p id="page-content-error" className="text-sm text-red-600">{form.errors.content}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        <SectionEditor
                            sectionTypes={sectionTypes}
                            sections={form.data.sections}
                            media={media}
                            onChange={(sections) => form.setData('sections', sections)}
                        />

                        {page?.revisions?.length > 0 && (
                            <Card>
                                <CardHeader className="border-b border-slate-100">
                                    <div className="flex items-center gap-3">
                                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600">
                                            <History className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <CardTitle>Revision history</CardTitle>
                                            <CardDescription>Restore an earlier saved version of this page.</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="divide-y divide-slate-100 p-6">
                                    {page.revisions.map((revision) => (
                                        <div className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={revision.id}>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">{revision.label}</p>
                                                <p className="mt-1 text-xs text-slate-500">{new Date(revision.created_at).toLocaleString()}</p>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => router.post(`/admin/pages/${page.id}/revisions/${revision.id}/restore`)}
                                            >
                                                Restore
                                            </Button>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <aside className="space-y-6 xl:sticky xl:top-36">
                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <CardTitle>Publishing</CardTitle>
                                        <CardDescription>Control where and how this page appears.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-5 p-5">
                                <div className="space-y-2">
                                    <Label htmlFor="page-status">Status</Label>
                                    <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                                        <SelectTrigger id="page-status"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">Draft</SelectItem>
                                            <SelectItem value="published">Published</SelectItem>
                                            <SelectItem value="archived">Archived</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <p className="text-xs text-slate-500">
                                        {form.data.status === 'published'
                                            ? 'This page is visible to website visitors.'
                                            : form.data.status === 'archived'
                                                ? 'This page is hidden from the public website.'
                                                : 'Only administrators can preview this page.'}
                                    </p>
                                    {form.errors.status && <p className="text-sm text-red-600">{form.errors.status}</p>}
                                </div>

                                <div className="space-y-3 border-t border-slate-100 pt-4">
                                    <p className="text-sm font-medium text-slate-800">Search visibility</p>
                                    <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
                                        <Checkbox
                                            id="robots-index"
                                            className="mt-0.5"
                                            checked={form.data.robots_index}
                                            onCheckedChange={(checked) => form.setData('robots_index', checked)}
                                        />
                                        <span>
                                            <span className="block text-sm font-medium text-slate-800">Allow search indexing</span>
                                            <span className="mt-0.5 block text-xs text-slate-500">Search engines may list this page.</span>
                                        </span>
                                    </label>
                                    <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
                                        <Checkbox
                                            id="robots-follow"
                                            className="mt-0.5"
                                            checked={form.data.robots_follow}
                                            onCheckedChange={(checked) => form.setData('robots_follow', checked)}
                                        />
                                        <span>
                                            <span className="block text-sm font-medium text-slate-800">Allow link following</span>
                                            <span className="mt-0.5 block text-xs text-slate-500">Search engines may follow page links.</span>
                                        </span>
                                    </label>
                                </div>

                                <div className="space-y-2 border-t border-slate-100 pt-4">
                                    <Label htmlFor="page-template">Template</Label>
                                    <Select value={form.data.template} onValueChange={(value) => form.setData('template', value)}>
                                        <SelectTrigger id="page-template"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="default">Default</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-50 text-violet-700">
                                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <CardTitle>Search appearance</CardTitle>
                                        <CardDescription>Optional metadata for search results.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 p-5">
                                <div className="space-y-2">
                                    <Label htmlFor="seo-title">SEO title</Label>
                                    <Input id="seo-title" value={form.data.seo_title} onChange={(event) => form.setData('seo_title', event.target.value)} placeholder="Use the page title if blank" />
                                    {form.errors.seo_title && <p className="text-sm text-red-600">{form.errors.seo_title}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="seo-description">Meta description</Label>
                                    <Textarea id="seo-description" className="min-h-24" value={form.data.seo_description} onChange={(event) => form.setData('seo_description', event.target.value)} placeholder="Describe this page in a sentence." />
                                    {form.errors.seo_description && <p className="text-sm text-red-600">{form.errors.seo_description}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="canonical-url">Canonical URL</Label>
                                    <Input id="canonical-url" type="url" value={form.data.canonical_url} onChange={(event) => form.setData('canonical_url', event.target.value)} placeholder="https://example.com/page" />
                                    {form.errors.canonical_url && <p className="text-sm text-red-600">{form.errors.canonical_url}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        {page && (
                            <Card className="border-red-200">
                                <CardContent className="flex items-center justify-between gap-4 p-5">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">Archive page</p>
                                        <p className="mt-1 text-xs text-slate-500">Hide it without permanently removing its history.</p>
                                    </div>
                                    <Button type="button" variant="destructive" size="sm" onClick={removePage}>
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                        Archive
                                    </Button>
                                </CardContent>
                            </Card>
                        )}
                    </aside>
                </div>
            </form>
        </AdminLayout>
    );
}
