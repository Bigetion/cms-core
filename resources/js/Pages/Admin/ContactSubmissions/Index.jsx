import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Inbox } from 'lucide-react';

const statusDetails = {
    new: { label: 'New', variant: 'warning' },
    read: { label: 'Read', variant: 'secondary' },
    replied: { label: 'Replied', variant: 'success' },
    archived: { label: 'Archived', variant: 'destructive' },
};

function formatDate(value) {
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export default function Index({ submissions, filters, newCount }) {
    function filterByStatus(status) {
        router.get('/admin/contact-submissions', { status: status === 'all' ? undefined : status }, { preserveState: true, preserveScroll: true });
    }

    return (
        <AdminLayout title="Contact inbox">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Conversations</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">Contact inbox</h1>
                    <p className="mt-1 text-sm text-slate-500">Messages from the public contact form.</p>
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="submission-status-filter" className="text-xs font-semibold text-slate-600">Filter submissions</Label>
                    <Select value={filters.status || 'all'} onValueChange={filterByStatus}>
                        <SelectTrigger id="submission-status-filter" className="block min-w-44 font-normal">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All statuses</SelectItem>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="read">Read</SelectItem>
                            <SelectItem value="replied">Replied</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Card>
                <CardHeader className="border-b border-slate-100">
                    <CardTitle>Messages</CardTitle>
                    <CardDescription>{newCount} new message{newCount === 1 ? '' : 's'} need attention</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    {submissions.data.length ? (
                        <div className="divide-y divide-slate-100">
                            {submissions.data.map((submission) => {
                                const status = statusDetails[submission.status] || statusDetails.new;

                                return (
                                    <Link key={submission.id} href={`/admin/contact-submissions/${submission.id}`} className="block px-5 py-5 transition-colors hover:bg-slate-50 md:px-6">
                                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h2 className="font-semibold text-slate-900">{submission.subject}</h2>
                                                    <Badge variant={status.variant}>{status.label}</Badge>
                                                </div>
                                                <p className="mt-1 text-sm text-slate-600">{submission.name} <span className="text-slate-400">·</span> {submission.email}</p>
                                                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">{submission.message}</p>
                                            </div>
                                            <time dateTime={submission.created_at} className="shrink-0 text-xs text-slate-500">{formatDate(submission.created_at)}</time>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="grid min-h-64 place-items-center px-6 text-center">
                            <div>
                                <Inbox className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
                                <h2 className="mt-4 font-semibold text-slate-900">No messages in this view</h2>
                                <p className="mt-1 text-sm text-slate-500">New contact form submissions will appear here.</p>
                            </div>
                        </div>
                    )}
                </CardContent>
                {submissions.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-4">
                        {submissions.links.map((link, index) => (
                            <Button key={`${link.label}-${index}`} asChild={Boolean(link.url)} variant={link.active ? 'default' : 'secondary'} size="sm" disabled={!link.url}>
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
