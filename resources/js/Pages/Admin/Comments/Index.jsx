import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { MessageSquareText, ShieldAlert, Trash2 } from 'lucide-react';

const statusDetails = {
    pending: { label: 'Pending review', variant: 'warning' },
    approved: { label: 'Approved', variant: 'success' },
    spam: { label: 'Spam', variant: 'destructive' },
};

function formatDate(value) {
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export default function Index({ comments, filters, pendingCount }) {
    function changeStatus(comment, status) {
        router.patch(`/admin/comments/${comment.id}`, { status }, { preserveScroll: true });
    }

    function deleteComment(comment) {
        if (window.confirm(`Delete the comment from ${comment.author_name}?`)) {
            router.delete(`/admin/comments/${comment.id}`, { preserveScroll: true });
        }
    }

    function filterByStatus(status) {
        router.get('/admin/comments', { status: status === 'all' ? undefined : status }, { preserveState: true, preserveScroll: true });
    }

    return (
        <AdminLayout title="Comments">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Community</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">Comments</h1>
                    <p className="mt-1 text-sm text-slate-500">Review reader comments before they appear on your website.</p>
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="comments-status-filter" className="text-xs font-semibold text-slate-600">Filter comments</Label>
                    <Select value={filters.status || 'all'} onValueChange={filterByStatus}>
                        <SelectTrigger id="comments-status-filter" className="block min-w-48 font-normal">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All statuses</SelectItem>
                            <SelectItem value="pending">Pending review</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="spam">Spam</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Card>
                <CardHeader className="border-b border-slate-100">
                    <CardTitle>Moderation queue</CardTitle>
                    <CardDescription>{pendingCount} comment{pendingCount === 1 ? '' : 's'} waiting for review</CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-slate-100 p-0">
                    {comments.data.length ? comments.data.map((comment) => {
                        const status = statusDetails[comment.status] || statusDetails.pending;

                        return (
                            <article key={comment.id} className="p-5 md:p-6">
                                <div className="flex flex-col justify-between gap-4 lg:flex-row">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h2 className="font-semibold text-slate-900">{comment.author_name}</h2>
                                            <a href={`mailto:${comment.author_email}`} className="text-sm text-slate-500 hover:text-blue-700">{comment.author_email}</a>
                                            <Badge variant={status.variant}>{status.label}</Badge>
                                        </div>
                                        <p className="mt-1 text-xs text-slate-500">
                                            On <Link href={`/admin/posts/${comment.post.id}/edit`} className="font-medium text-blue-700 hover:text-blue-900">{comment.post.title}</Link>
                                            <span aria-hidden="true"> · </span>
                                            {formatDate(comment.created_at)}
                                        </p>
                                        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">{comment.content}</p>
                                        {comment.moderator && <p className="mt-3 text-xs text-slate-500">Reviewed by {comment.moderator.name}</p>}
                                    </div>
                                    <div className="flex shrink-0 flex-wrap gap-2 lg:justify-end">
                                        {comment.status !== 'approved' && (
                                            <Button type="button" size="sm" onClick={() => changeStatus(comment, 'approved')}>
                                                <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Approve
                                            </Button>
                                        )}
                                        {comment.status !== 'spam' && (
                                            <Button type="button" size="sm" variant="secondary" onClick={() => changeStatus(comment, 'spam')}>
                                                <ShieldAlert className="h-4 w-4" aria-hidden="true" /> Mark spam
                                            </Button>
                                        )}
                                        {comment.status !== 'pending' && (
                                            <Button type="button" size="sm" variant="secondary" onClick={() => changeStatus(comment, 'pending')}>Move to review</Button>
                                        )}
                                        <Button type="button" size="icon" variant="ghost" aria-label={`Delete comment from ${comment.author_name}`} onClick={() => deleteComment(comment)}>
                                            <Trash2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                                        </Button>
                                    </div>
                                </div>
                            </article>
                        );
                    }) : (
                        <div className="grid min-h-64 place-items-center px-6 text-center">
                            <div>
                                <MessageSquareText className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
                                <p className="mt-4 font-semibold text-slate-900">No comments in this view</p>
                                <p className="mt-1 text-sm text-slate-500">New public comments will appear here for moderation.</p>
                            </div>
                        </div>
                    )}
                </CardContent>
                {comments.links.length > 3 && (
                    <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-4">
                        {comments.links.map((link, index) => (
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
