import { Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { Plus, FileText, Pencil } from 'lucide-react';

export default function Index({ pages }) {
    return (
        <AdminLayout title="Pages">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Content</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950">Pages</h1>
                    <p className="mt-1 text-sm text-slate-500">Create and publish website content.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/pages/create"><Plus className="h-4 w-4" /> Create page</Link>
                </Button>
            </div>
            <Card>
                <CardHeader className="border-b border-slate-100">
                    <CardTitle>All pages</CardTitle>
                    <CardDescription>{pages.data.length} page{pages.data.length === 1 ? '' : 's'} in this view</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                {pages.data.length === 0 ? (
                    <div className="grid min-h-72 place-items-center px-6 text-center">
                        <div>
                            <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-500"><FileText className="h-5 w-5" /></span>
                            <p className="mt-4 font-semibold text-slate-900">No pages yet</p>
                            <p className="mt-1 text-sm text-slate-500">Create the first page for this website.</p>
                        </div>
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Slug</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Updated</TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pages.data.map((page) => (
                                <TableRow key={page.id}>
                                    <TableCell><span className="font-medium text-slate-900">{page.title}</span></TableCell>
                                    <TableCell><code className="text-xs text-slate-500">/{page.slug}</code></TableCell>
                                    <TableCell>
                                        <Badge variant={page.status === 'published' ? 'success' : page.status === 'draft' ? 'secondary' : 'destructive'}>
                                            {page.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-slate-500">{new Date(page.updated_at).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Button asChild variant="ghost" size="icon" aria-label={`Edit ${page.title}`}>
                                            <Link href={`/admin/pages/${page.id}/edit`}><Pencil className="h-4 w-4" aria-hidden="true" /></Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
