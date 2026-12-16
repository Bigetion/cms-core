import AdminLayout from '../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../Components/UI/card';
import { Badge } from '../../Components/UI/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../Components/UI/table';
import { Avatar, AvatarFallback } from '../../Components/UI/avatar';
import { Users, CheckCircle2, FileText, PencilLine } from 'lucide-react';

export default function Dashboard({ metrics, recentUsers, canManageUsers }) {
    const dashboardMetrics = [
        ...(canManageUsers ? [
            { label: 'Users', value: metrics.users, detail: `${metrics.activeUsers} active`, icon: Users, tone: 'bg-blue-50 text-blue-700' },
            { label: 'Active users', value: metrics.activeUsers, detail: 'Authorized access', icon: CheckCircle2, tone: 'bg-cyan-50 text-cyan-700' },
        ] : []),
        { label: 'Published pages', value: metrics.publishedPages, detail: 'Live content', icon: FileText, tone: 'bg-emerald-50 text-emerald-700' },
        { label: 'Draft pages', value: metrics.draftPages, detail: 'Awaiting publish', icon: PencilLine, tone: 'bg-amber-50 text-amber-700' },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Overview</p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">Welcome back</h1>
                </div>
                <p className="text-sm text-slate-500">
                    {canManageUsers ? 'Overview of website content and team access.' : 'Overview of website content.'}
                </p>
            </div>
            <div className={`mb-6 grid gap-4 sm:grid-cols-2 ${canManageUsers ? 'xl:grid-cols-4' : 'xl:grid-cols-2'}`}>
                {dashboardMetrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <Card key={metric.label} className="border-slate-200">
                            <CardContent className="p-5">
                                <div className="mb-5 flex items-center justify-between">
                                    <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                                    <span className={`grid h-9 w-9 place-items-center rounded-lg ${metric.tone}`}><Icon className="h-4 w-4" /></span>
                                </div>
                                <p className="text-3xl font-bold tracking-tight text-slate-950">{metric.value}</p>
                                <p className="mt-2 text-xs text-slate-400">{metric.detail}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {canManageUsers && <Card>
                <CardHeader className="border-b border-slate-100">
                    <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Team</p>
                        <CardTitle>Recent users</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                {recentUsers.length === 0 ? (
                    <p className="px-6 py-10 text-sm text-slate-500">No users yet.</p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8"><AvatarFallback>{user.name?.charAt(0)?.toUpperCase()}</AvatarFallback></Avatar>
                                            <span className="font-medium text-slate-900">{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-slate-500">{user.email}</TableCell>
                                    <TableCell><Badge variant={user.active ? 'success' : 'secondary'}>{user.active ? 'Active' : 'Inactive'}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                </CardContent>
            </Card>}
        </AdminLayout>
    );
}
