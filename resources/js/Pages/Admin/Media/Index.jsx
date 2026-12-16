import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { FileUpload } from '../../../Components/UI/file-upload';
import { Textarea } from '../../../Components/UI/textarea';
import { Label } from '../../../Components/UI/label';
import { Button } from '../../../Components/UI/button';
import { Upload, Image, Trash2 } from 'lucide-react';

export default function Index({ media }) {
    const form = useForm({
        file: null,
        alt_text: '',
        caption: '',
    });

    function upload(event) {
        event.preventDefault();
        form.post('/admin/media', {
            forceFormData: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <AdminLayout title="Media Library">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Assets</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Media Library</h1>
            </div>
            <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
                <Card>
                    <CardHeader>
                        <CardTitle>Upload media</CardTitle>
                        <CardDescription>Images and PDF documents up to 5 MB.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={upload}>
                            <div className="space-y-2">
                                <Label htmlFor="media-file">File</Label>
                                <FileUpload
                                    id="media-file"
                                    accept=".jpg,.jpeg,.png,.webp,.pdf"
                                    file={form.data.file}
                                    aria-invalid={Boolean(form.errors.file)}
                                    aria-describedby={form.errors.file ? 'media-file-error' : undefined}
                                    onChange={(event) => form.setData('file', event.target.files[0])}
                                />
                                {form.errors.file && <p id="media-file-error" className="text-sm text-red-600">{form.errors.file}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="media-alt">Alt text</Label>
                                <Input id="media-alt" value={form.data.alt_text} onChange={(event) => form.setData('alt_text', event.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="media-caption">Caption</Label>
                                <Textarea id="media-caption" value={form.data.caption} onChange={(event) => form.setData('caption', event.target.value)} />
                            </div>
                            <Button type="submit" className="w-full" disabled={form.processing || ! form.data.file}>
                                <Upload className="h-4 w-4" /> Upload
                            </Button>
                        </form>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="border-b border-slate-100">
                        <CardTitle>Library</CardTitle>
                        <CardDescription>{media.data.length} item{media.data.length === 1 ? '' : 's'}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-5">
                    {media.data.length === 0 ? <p>No media uploaded.</p> : (
                        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 2xl:grid-cols-4">
                            {media.data.map((item) => (
                                <article key={item.id} className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                                    <div className="grid aspect-[4/3] place-items-center overflow-hidden bg-slate-100">
                                        {item.mime_type.startsWith('image/') ? <img className="h-full w-full object-cover" src={`/storage/${item.path}`} alt={item.alt_text || ''} /> : <Image className="h-7 w-7 text-slate-400" />}
                                    </div>
                                    <div className="p-3">
                                        <strong className="block truncate text-sm text-slate-900">{item.original_name}</strong>
                                        <small className="mt-1 block text-xs text-slate-400">{item.mime_type}</small>
                                    </div>
                                    <Button type="button" variant="ghost" size="sm" className="m-2 mt-0 w-[calc(100%-16px)] text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => {
                                        if (window.confirm(`Delete ${item.original_name}?`)) router.delete(`/admin/media/${item.id}`);
                                    }}><Trash2 className="h-4 w-4" /> Delete</Button>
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
