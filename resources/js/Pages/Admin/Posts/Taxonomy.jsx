import { useRef, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { FolderPlus, Pencil, Plus, Save, Tag, Trash2, X } from 'lucide-react';
import { Badge } from '@/Components/ui/badge';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Textarea } from '@/Components/ui/textarea';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Taxonomy({ kind, items, basePath, title, description }) {
    const hasDescription = kind === 'categories';
    const singularLabel = hasDescription ? 'category' : 'tag';
    const pluralLabel = hasDescription ? 'categories' : 'tags';
    const TaxonomyIcon = hasDescription ? FolderPlus : Tag;
    const formNameId = `${singularLabel}-name`;
    const formSlugId = `${singularLabel}-slug`;
    const formDescriptionId = `${singularLabel}-description`;
    const errorSummaryRef = useRef(null);
    const nameInputRef = useRef(null);
    const [editingItem, setEditingItem] = useState(null);
    const form = useForm({
        name: '',
        slug: '',
        ...(hasDescription ? { description: '' } : {}),
    });

    function resetEditor() {
        setEditingItem(null);
        form.reset();
        form.clearErrors();
    }

    function focusErrorSummary() {
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
    }

    function editItem(item) {
        setEditingItem(item);
        form.clearErrors();
        form.setData({
            name: item.name,
            slug: item.slug,
            ...(hasDescription ? { description: item.description ?? '' } : {}),
        });
        requestAnimationFrame(() => nameInputRef.current?.focus());
    }

    function submit(event) {
        event.preventDefault();

        const options = {
            onSuccess: resetEditor,
            onError: focusErrorSummary,
            preserveScroll: true,
        };

        if (editingItem) {
            form.put(`${basePath}/${editingItem.id}`, options);
            return;
        }

        form.post(basePath, options);
    }

    function deleteItem(item) {
        if (!window.confirm(`Delete "${item.name}"?`)) {
            return;
        }

        router.delete(`${basePath}/${item.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (editingItem?.id === item.id) {
                    resetEditor();
                }
            },
        });
    }

    const errors = [
        ['name', 'Name', formNameId],
        ['slug', 'Slug', formSlugId],
        ...(hasDescription ? [['description', 'Description', formDescriptionId]] : []),
    ].filter(([field]) => form.errors[field]);
    const descriptionFieldId = form.errors.description
        ? `${formDescriptionId}-error`
        : undefined;

    return (
        <AdminLayout title={title}>
            <Head title={title} />

            <div className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-slate-500">Post organization</p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
                    <p className="mt-2 max-w-2xl text-sm text-slate-600">
                        {description}
                    </p>
                </div>

                <div className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_360px]">
                    <Card className="min-w-0 overflow-hidden">
                        <CardHeader className="flex flex-row items-start justify-between gap-4">
                            <div>
                                <CardTitle>{hasDescription ? 'Category library' : 'Tag library'}</CardTitle>
                                <CardDescription className="mt-1">
                                    {items.length} {items.length === 1 ? singularLabel : pluralLabel}
                                </CardDescription>
                            </div>
                            <Badge variant="secondary">{items.length} total</Badge>
                        </CardHeader>

                        <CardContent className="p-0">
                            {items.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{hasDescription ? 'Category' : 'Tag'}</TableHead>
                                            {hasDescription && <TableHead>Description</TableHead>}
                                            <TableHead className="whitespace-nowrap">Posts</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {items.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="min-w-44">
                                                    <p className="font-medium text-slate-900">{item.name}</p>
                                                    <p className="mt-1 break-all font-mono text-xs text-slate-500">
                                                        /{item.slug}
                                                    </p>
                                                </TableCell>
                                                {hasDescription && (
                                                    <TableCell className="max-w-[360px]">
                                                        <p className="line-clamp-2 break-words text-sm text-slate-600">
                                                            {item.description || 'No description'}
                                                        </p>
                                                    </TableCell>
                                                )}
                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {item.posts_count} {item.posts_count === 1 ? 'post' : 'posts'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex justify-end gap-1">
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            aria-label={`Edit ${singularLabel} ${item.name}`}
                                                            disabled={form.processing}
                                                            onClick={() => editItem(item)}
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            aria-label={`Delete ${singularLabel} ${item.name}`}
                                                            disabled={form.processing}
                                                            onClick={() => deleteItem(item)}
                                                        >
                                                            <Trash2 className="size-4 text-rose-600" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="flex flex-col items-center px-6 py-14 text-center">
                                    <div className="mb-4 rounded-full bg-slate-100 p-3 text-slate-600">
                                        {hasDescription ? (
                                            <FolderPlus className="size-6" />
                                        ) : (
                                            <Tag className="size-6" />
                                        )}
                                    </div>
                                    <h2 className="font-semibold text-slate-900">No {pluralLabel} yet</h2>
                                    <p className="mt-1 max-w-sm text-sm text-slate-600">
                                        Add your first {singularLabel} with the form to keep posts organized.
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-slate-100 p-2 text-slate-700">
                                    {editingItem ? (
                                        <Pencil className="size-5" />
                                    ) : (
                                        <TaxonomyIcon className="size-5" />
                                    )}
                                </div>
                                <div>
                                    <CardTitle>
                                        {editingItem ? `Edit ${singularLabel}` : `Add ${singularLabel}`}
                                    </CardTitle>
                                    <CardDescription className="mt-1">
                                        {editingItem
                                            ? `Update the details for "${editingItem.name}".`
                                            : `Create a ${singularLabel} for organizing posts.`}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <form noValidate onSubmit={submit} className="space-y-5">
                                {errors.length > 0 && (
                                    <div
                                        ref={errorSummaryRef}
                                        tabIndex={-1}
                                        role="alert"
                                        className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                                    >
                                        <p className="font-semibold">Please review the following fields:</p>
                                        <ul className="mt-2 list-inside list-disc space-y-1">
                                            {errors.map(([field, label, inputId]) => (
                                                <li key={field}>
                                                    <a className="underline underline-offset-2" href={`#${inputId}`}>
                                                        {label}: {form.errors[field]}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <Label htmlFor={formNameId}>
                                        Name <span className="text-rose-600">*</span>
                                    </Label>
                                    <Input
                                        ref={nameInputRef}
                                        id={formNameId}
                                        value={form.data.name}
                                        onChange={(event) => form.setData('name', event.target.value)}
                                        aria-invalid={Boolean(form.errors.name)}
                                        aria-describedby={form.errors.name ? `${formNameId}-error` : undefined}
                                        autoComplete="off"
                                        required
                                        placeholder={hasDescription ? 'e.g. Product updates' : 'e.g. Announcements'}
                                    />
                                    {form.errors.name && (
                                        <p id={`${formNameId}-error`} className="text-sm text-rose-700">
                                            {form.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={formSlugId}>URL slug</Label>
                                    <Input
                                        id={formSlugId}
                                        value={form.data.slug}
                                        onChange={(event) => form.setData('slug', event.target.value)}
                                        aria-invalid={Boolean(form.errors.slug)}
                                        aria-describedby={form.errors.slug ? `${formSlugId}-error` : undefined}
                                        autoComplete="off"
                                        placeholder="e.g. product-updates"
                                    />
                                    <p className="text-xs text-slate-500">
                                        Leave blank to generate it from the name.
                                    </p>
                                    {form.errors.slug && (
                                        <p id={`${formSlugId}-error`} className="text-sm text-rose-700">
                                            {form.errors.slug}
                                        </p>
                                    )}
                                </div>

                                {hasDescription && (
                                    <div className="space-y-2">
                                        <Label htmlFor={formDescriptionId}>Description</Label>
                                        <Textarea
                                            id={formDescriptionId}
                                            value={form.data.description}
                                            onChange={(event) => form.setData('description', event.target.value)}
                                            aria-invalid={Boolean(form.errors.description)}
                                            aria-describedby={descriptionFieldId}
                                            rows={4}
                                            placeholder="Describe what belongs in this category..."
                                        />
                                        {form.errors.description && (
                                            <p id={descriptionFieldId} className="text-sm text-rose-700">
                                                {form.errors.description}
                                            </p>
                                        )}
                                    </div>
                                )}

                                <div className="flex flex-wrap gap-2 pt-1">
                                    <Button type="submit" disabled={form.processing}>
                                        {form.processing ? (
                                            'Saving...'
                                        ) : editingItem ? (
                                            <>
                                                <Save className="size-4" />
                                                Save changes
                                            </>
                                        ) : (
                                            <>
                                                <Plus className="size-4" />
                                                Add {singularLabel}
                                            </>
                                        )}
                                    </Button>
                                    {editingItem && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={form.processing}
                                            onClick={resetEditor}
                                        >
                                            <X className="size-4" />
                                            Cancel
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
