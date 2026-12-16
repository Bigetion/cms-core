import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Textarea } from '../../../Components/UI/textarea';
import { ArrowLeft, Mail, Phone, Save } from 'lucide-react';

const statusDetails = {
    new: { label: 'New', variant: 'warning' },
    read: { label: 'Read', variant: 'secondary' },
    replied: { label: 'Replied', variant: 'success' },
    archived: { label: 'Archived', variant: 'destructive' },
};

function formatDate(value) {
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeStyle: 'short' }).format(new Date(value));
}

export default function Show({ submission }) {
    const form = useForm({
        status: submission.status,
        admin_note: submission.admin_note || '',
    });
    const status = statusDetails[submission.status] || statusDetails.new;

    function submit(event) {
        event.preventDefault();
        form.patch(`/admin/contact-submissions/${submission.id}`);
    }

    return (
        <AdminLayout title="Contact submission">
            <div className="mb-6">
                <Link href="/admin/contact-submissions" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to inbox
                </Link>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">{submission.subject}</h1>
                    <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <p className="mt-1 text-sm text-slate-500">Received {formatDate(submission.created_at)}</p>
            </div>

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
                <Card>
                    <CardHeader className="border-b border-slate-100">
                        <CardTitle>Message</CardTitle>
                        <CardDescription>Submitted by {submission.name}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 p-6">
                        <a href={`mailto:${submission.email}`} className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900">
                            <Mail className="h-4 w-4" aria-hidden="true" /> {submission.email}
                        </a>
                        {submission.phone && (
                            <a href={`tel:${submission.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900">
                                <Phone className="h-4 w-4" aria-hidden="true" /> {submission.phone}
                            </a>
                        )}
                        <div className="rounded-xl bg-slate-50 p-5">
                            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">{submission.message}</p>
                        </div>
                        {submission.handler && (
                            <p className="text-xs text-slate-500">Last handled by {submission.handler.name} on {formatDate(submission.handled_at)}</p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="border-b border-slate-100">
                        <CardTitle>Follow-up</CardTitle>
                        <CardDescription>Track the response and keep internal notes.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-5">
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="submission-status">Status</Label>
                                <Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}>
                                    <SelectTrigger id="submission-status"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="new">New</SelectItem>
                                        <SelectItem value="read">Read</SelectItem>
                                        <SelectItem value="replied">Replied</SelectItem>
                                        <SelectItem value="archived">Archived</SelectItem>
                                    </SelectContent>
                                </Select>
                                {form.errors.status && <p className="text-sm text-red-600">{form.errors.status}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="submission-note">Internal note</Label>
                                <Textarea id="submission-note" className="min-h-32" value={form.data.admin_note} onChange={(event) => form.setData('admin_note', event.target.value)} />
                                {form.errors.admin_note && <p className="text-sm text-red-600">{form.errors.admin_note}</p>}
                            </div>
                            <Button type="submit" disabled={form.processing}>
                                <Save className="h-4 w-4" aria-hidden="true" /> {form.processing ? 'Saving…' : 'Save follow-up'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
