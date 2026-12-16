import { Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { History } from 'lucide-react';

const actionVerbs = {
    store: 'Created',
    update: 'Updated',
    destroy: 'Deleted',
    restore: 'Restored',
    move: 'Reordered',
    reorder: 'Reordered',
    publish: 'Published',
};

const subjectLabels = {
    'cctv-packages': 'CCTV package',
    'contact-submissions': 'contact submission',
    items: 'menu item',
    pages: 'page',
    'post-categories': 'post category',
    posts: 'post',
    revisions: 'revision',
    roles: 'role',
    settings: 'website settings',
    'site-content': 'website content',
    tags: 'tag',
    users: 'user',
    comments: 'comment',
    media: 'media item',
};

const subjectTypeLabels = {
    CctvPackage: 'CCTV package',
    ContactSubmission: 'contact submission',
    MenuItem: 'menu item',
    PageRevision: 'page revision',
    PostCategory: 'post category',
    SiteContent: 'website content',
};

function formatAction(action) {
    if (action === 'admin.posts.bulk-archive') {
        return 'Archived selected posts';
    }

    if (action === 'admin.settings') {
        return 'Updated website settings';
    }

    const segments = action.split('.').filter((segment) => segment !== 'admin');
    const operation = segments.pop();
    const target = segments.pop();
    const verb = actionVerbs[operation] || 'Changed';
    const subject = subjectLabels[target] || target?.replace(/[-_]/g, ' ') || 'website';

    return `${verb} ${subject}`;
}

function formatSubject(log) {
    if (!log.subject_type) {
        return '—';
    }

    const label = subjectTypeLabels[log.subject_type]
        || log.subject_type.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

    return `${label}${log.subject_id ? ` #${log.subject_id}` : ''}`;
}

export default function Index({ logs }) {
    return (
        <AdminLayout title="Activity Log">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Administration</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Activity Log</h1>
                <p className="mt-1 text-sm text-slate-500">Review successful changes made by administrators and editors.</p>
            </div>

            <Card>
                <CardHeader className="border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700">
                            <History className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                            <CardTitle>Recent activity</CardTitle>
                            <CardDescription className="mt-1">
                                {logs.total} recorded action{logs.total === 1 ? '' : 's'}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {logs.data.length === 0 ? (
                        <div className="grid min-h-72 place-items-center px-6 text-center">
                            <div>
                                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-500">
                                    <History className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <p className="mt-4 font-semibold text-slate-900">No activity recorded yet</p>
                                <p className="mt-1 text-sm text-slate-500">Successful changes to admin content will appear here.</p>
                            </div>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Actor</TableHead>
                                    <TableHead>Action</TableHead>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>When</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {logs.data.map((log) => (
                                    <TableRow key={log.id}>
                                        <TableCell className="font-medium text-slate-900">{log.user?.name || 'Former user'}</TableCell>
                                        <TableCell><Badge variant="secondary">{formatAction(log.action)}</Badge></TableCell>
                                        <TableCell className="text-slate-600">{formatSubject(log)}</TableCell>
                                        <TableCell className="whitespace-nowrap text-sm text-slate-500">
                                            <time dateTime={log.created_at}>{new Date(log.created_at).toLocaleString()}</time>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
                {logs.links.length > 3 && (
                    <nav className="flex flex-wrap justify-end gap-2 border-t border-slate-100 px-5 py-4" aria-label="Activity log pages">
                        {logs.links.map((link, index) => (
                            <Button
                                key={`${link.label}-${index}`}
                                asChild={Boolean(link.url)}
                                variant={link.active ? 'default' : 'secondary'}
                                size="sm"
                                disabled={!link.url}
                            >
                                {link.url
                                    ? (
                                        <Link href={link.url} preserveScroll aria-current={link.active ? 'page' : undefined}>
                                            {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                        </Link>
                                    )
                                    : <span>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</span>}
                            </Button>
                        ))}
                    </nav>
                )}
            </Card>
        </AdminLayout>
    );
}
