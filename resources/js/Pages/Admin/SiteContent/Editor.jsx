import { Link, useForm } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Textarea } from '../../../Components/UI/textarea';
import { DateTimePicker } from '../../../Components/UI/datetime-picker';
import { ArrowLeft, Save } from 'lucide-react';

const initialForm = {
    type: 'service',
    title: '',
    slug: '',
    subtitle: '',
    excerpt: '',
    body: '',
    featured_media_id: '',
    action_label: '',
    action_url: '',
    event_at: '',
    rating: '',
    sort_order: 0,
    status: 'draft',
    published_at: '',
};

function FieldError({ id, children }) {
    return children ? <p id={id} className="text-xs font-medium text-red-600">{children}</p> : null;
}

function ContentFields({ form, types, media }) {
    const typeLabel = types[form.data.type] || 'Konten';

    return (
        <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
                <Label htmlFor="content-type">Content type</Label>
                <Select value={form.data.type} onValueChange={(value) => form.setData('type', value)}>
                    <SelectTrigger id="content-type"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        {Object.entries(types).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
                    </SelectContent>
                </Select>
                <FieldError id="content-type-error">{form.errors.type}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-title">{form.data.type === 'team_member' ? 'Name' : 'Title'}</Label>
                <Input id="content-title" required aria-invalid={Boolean(form.errors.title)} aria-describedby={form.errors.title ? 'content-title-error' : undefined} value={form.data.title} onChange={(event) => form.setData('title', event.target.value)} />
                <FieldError id="content-title-error">{form.errors.title}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-slug">URL slug</Label>
                <Input id="content-slug" aria-invalid={Boolean(form.errors.slug)} aria-describedby={form.errors.slug ? 'content-slug-error' : undefined} value={form.data.slug} onChange={(event) => form.setData('slug', event.target.value)} placeholder="Leave blank to generate from title" />
                <FieldError id="content-slug-error">{form.errors.slug}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-subtitle">
                    {form.data.type === 'team_member' ? 'Role / position' : form.data.type === 'testimonial' ? 'Name / organization' : 'Subtitle'}
                </Label>
                <Input id="content-subtitle" aria-invalid={Boolean(form.errors.subtitle)} aria-describedby={form.errors.subtitle ? 'content-subtitle-error' : undefined} value={form.data.subtitle} onChange={(event) => form.setData('subtitle', event.target.value)} />
                <FieldError id="content-subtitle-error">{form.errors.subtitle}</FieldError>
            </div>
            <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="content-excerpt">{form.data.type === 'testimonial' ? 'Quote' : form.data.type === 'gallery' ? 'Caption' : 'Short description'}</Label>
                <Textarea id="content-excerpt" aria-invalid={Boolean(form.errors.excerpt)} aria-describedby={form.errors.excerpt ? 'content-excerpt-error' : undefined} value={form.data.excerpt} onChange={(event) => form.setData('excerpt', event.target.value)} />
                <FieldError id="content-excerpt-error">{form.errors.excerpt}</FieldError>
            </div>
            <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="content-body">{form.data.type === 'testimonial' ? 'Additional context' : 'Full content / biography'}</Label>
                <Textarea id="content-body" className="min-h-40 leading-6" aria-invalid={Boolean(form.errors.body)} aria-describedby={form.errors.body ? 'content-body-error' : undefined} value={form.data.body} onChange={(event) => form.setData('body', event.target.value)} />
                <FieldError id="content-body-error">{form.errors.body}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-image">Featured image{form.data.type === 'gallery' ? ' (required)' : ''}</Label>
                <Select
                    value={form.data.featured_media_id ? String(form.data.featured_media_id) : 'none'}
                    onValueChange={(value) => form.setData('featured_media_id', value === 'none' ? '' : value)}
                    required={form.data.type === 'gallery'}
                >
                    <SelectTrigger
                        id="content-image"
                        aria-invalid={Boolean(form.errors.featured_media_id)}
                        aria-describedby={form.errors.featured_media_id ? 'content-image-error' : undefined}
                    >
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">No image selected</SelectItem>
                        {media.map((image) => <SelectItem key={image.id} value={String(image.id)}>{image.alt_text || image.caption || `Image ${image.id}`}</SelectItem>)}
                    </SelectContent>
                </Select>
                {media.length === 0 && (
                    <p className="text-xs text-slate-500">
                        Upload images in the <Link href="/admin/media" className="font-semibold text-blue-700 underline underline-offset-2">Media Library</Link> first.
                    </p>
                )}
                <FieldError id="content-image-error">{form.errors.featured_media_id}</FieldError>
            </div>
            {form.data.type === 'service' && (
                <>
                    <div className="space-y-1.5">
                        <Label htmlFor="content-action-label">Call-to-action label</Label>
                        <Input id="content-action-label" aria-invalid={Boolean(form.errors.action_label)} aria-describedby={form.errors.action_label ? 'content-action-label-error' : undefined} value={form.data.action_label} onChange={(event) => form.setData('action_label', event.target.value)} placeholder="Learn more" />
                        <FieldError id="content-action-label-error">{form.errors.action_label}</FieldError>
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                        <Label htmlFor="content-action-url">Call-to-action URL</Label>
                        <Input id="content-action-url" aria-invalid={Boolean(form.errors.action_url)} aria-describedby={form.errors.action_url ? 'content-action-url-error' : undefined} value={form.data.action_url} onChange={(event) => form.setData('action_url', event.target.value)} placeholder="/kontak or https://" />
                        <FieldError id="content-action-url-error">{form.errors.action_url}</FieldError>
                    </div>
                </>
            )}
            {form.data.type === 'announcement' && (
                <div className="space-y-1.5">
                    <Label htmlFor="content-event-at">Event date and time</Label>
                    <DateTimePicker id="content-event-at" aria-invalid={Boolean(form.errors.event_at)} aria-describedby={form.errors.event_at ? 'content-event-at-error' : undefined} value={form.data.event_at} onChange={(value) => form.setData('event_at', value)} />
                    <FieldError id="content-event-at-error">{form.errors.event_at}</FieldError>
                </div>
            )}
            {form.data.type === 'testimonial' && (
                <div className="space-y-1.5">
                    <Label htmlFor="content-rating">Rating (1–5)</Label>
                    <Input id="content-rating" type="number" min="1" max="5" aria-invalid={Boolean(form.errors.rating)} aria-describedby={form.errors.rating ? 'content-rating-error' : undefined} value={form.data.rating} onChange={(event) => form.setData('rating', event.target.value)} />
                    <FieldError id="content-rating-error">{form.errors.rating}</FieldError>
                </div>
            )}
            <div className="space-y-1.5">
                <Label htmlFor="content-status">Publication status</Label>
                <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                    <SelectTrigger id="content-status"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                </Select>
                <FieldError id="content-status-error">{form.errors.status}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-published-at">Publish at</Label>
                <DateTimePicker id="content-published-at" aria-invalid={Boolean(form.errors.published_at)} aria-describedby={form.errors.published_at ? 'content-published-at-error' : undefined} value={form.data.published_at} onChange={(value) => form.setData('published_at', value)} />
                <p className="text-xs text-slate-500">Leave blank to publish immediately when status is Published.</p>
                <FieldError id="content-published-at-error">{form.errors.published_at}</FieldError>
            </div>
            <div className="space-y-1.5">
                <Label htmlFor="content-sort-order">Display order</Label>
                <Input id="content-sort-order" type="number" min="0" aria-invalid={Boolean(form.errors.sort_order)} aria-describedby={form.errors.sort_order ? 'content-sort-order-error' : undefined} value={form.data.sort_order} onChange={(event) => form.setData('sort_order', event.target.value)} />
                <FieldError id="content-sort-order-error">{form.errors.sort_order}</FieldError>
            </div>
            <div className="flex items-end text-xs text-slate-500">
                Editing {typeLabel.toLowerCase()} content
            </div>
        </div>
    );
}

export default function Editor({ item, types, media }) {
    const form = useForm(item ? {
        type: item.type,
        title: item.title,
        slug: item.slug,
        subtitle: item.subtitle || '',
        excerpt: item.excerpt || '',
        body: item.body || '',
        featured_media_id: item.featured_media_id || '',
        action_label: item.action_label || '',
        action_url: item.action_url || '',
        event_at: item.event_at || '',
        rating: item.rating || '',
        sort_order: item.sort_order,
        status: item.status,
        published_at: item.published_at || '',
    } : initialForm);
    const errorSummary = useRef(null);
    const errors = Object.entries(form.errors);

    useEffect(() => {
        if (errors.length > 0) {
            errorSummary.current?.focus();
        }
    }, [form.errors]);

    function submit(event) {
        event.preventDefault();
        if (item) {
            form.put(`/admin/site-content/${item.id}`);
        } else {
            form.post('/admin/site-content');
        }
    }

    return (
        <AdminLayout title={item ? 'Edit Website Content' : 'Create Website Content'}>
            <div className="mb-6">
                <Button asChild variant="ghost" className="-ml-3 mb-3">
                    <Link href="/admin/site-content"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to content library</Link>
                </Button>
                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">{item ? 'Edit website content' : 'Create website content'}</h1>
                    {item && <Badge variant={item.status === 'published' ? 'success' : item.status === 'archived' ? 'destructive' : 'warning'}>{item.status}</Badge>}
                </div>
                <p className="mt-1 text-sm text-slate-500">Build reusable content for company, school, and organization websites.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{item ? item.title : 'Content details'}</CardTitle>
                    <CardDescription>Content is stored as plain text and safely rendered on the public website.</CardDescription>
                </CardHeader>
                <CardContent>
                    {errors.length > 0 && (
                        <div ref={errorSummary} tabIndex="-1" role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                            <p className="font-semibold">Please correct the following fields:</p>
                            <ul className="mt-2 list-inside list-disc">
                                {errors.map(([field, message]) => <li key={field}>{message}</li>)}
                            </ul>
                        </div>
                    )}
                    <form className="space-y-6" onSubmit={submit}>
                        <ContentFields form={form} types={types} media={media} />
                        <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                            <Button asChild variant="secondary">
                                <Link href="/admin/site-content">Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                <Save aria-hidden="true" className="h-4 w-4" />
                                {form.processing ? 'Saving…' : item ? 'Save changes' : 'Create content'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
