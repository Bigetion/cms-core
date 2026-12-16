import { router, useForm, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Avatar, AvatarFallback } from '../../../Components/UI/avatar';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../Components/UI/table';
import { Pencil, Plus, ShieldUser, Trash2, X } from 'lucide-react';

const errorFieldIds = {
    name: 'user-name',
    email: 'user-email',
    password: 'user-password',
    role_id: 'user-role',
    active: 'user-active',
};

function describedBy(...ids) {
    return ids.filter(Boolean).join(' ') || undefined;
}

export default function Index({ users, roles }) {
    const page = usePage();
    const currentUserId = page.props.auth?.user?.id;
    const [editingUser, setEditingUser] = useState(null);
    const errorSummaryRef = useRef(null);
    const form = useForm({
        name: '',
        email: '',
        password: '',
        role_id: roles[0]?.id || '',
        active: true,
    });
    const isEditingSelf = editingUser?.id === currentUserId;

    function resetEditor() {
        setEditingUser(null);
        form.reset();
        form.clearErrors();
    }

    function editUser(user) {
        setEditingUser(user);
        form.clearErrors();
        form.setData({
            name: user.name,
            email: user.email,
            password: '',
            role_id: user.role_id,
            active: user.active,
        });
    }

    function focusErrorSummary() {
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
    }

    function submit(event) {
        event.preventDefault();

        const options = {
            onSuccess: () => {
                if (editingUser) {
                    resetEditor();
                    return;
                }

                form.reset();
            },
            onError: focusErrorSummary,
        };

        if (editingUser) {
            form.put(`/admin/users/${editingUser.id}`, options);
            return;
        }

        form.post('/admin/users', options);
    }

    function removeUser(user) {
        if (window.confirm(`Delete ${user.name}?`)) {
            router.delete(`/admin/users/${user.id}`);
        }
    }

    return (
        <AdminLayout title="Users & Roles">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Access</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Users &amp; Roles</h1>
                <p className="mt-1 text-sm text-slate-500">Manage accounts and role assignments.</p>
            </div>
            <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700">
                                {editingUser
                                    ? <Pencil className="h-4 w-4" aria-hidden="true" />
                                    : <ShieldUser className="h-4 w-4" aria-hidden="true" />}
                            </span>
                            <div>
                                <CardTitle>{editingUser ? 'Edit user' : 'Add user'}</CardTitle>
                                <CardDescription>
                                    {editingUser ? 'Update account details and access.' : 'Create a team account.'}
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={submit} noValidate>
                            {Object.keys(form.errors).length > 0 && (
                                <div
                                    ref={errorSummaryRef}
                                    tabIndex={-1}
                                    role="alert"
                                    aria-labelledby="user-form-error-title"
                                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                                >
                                    <p id="user-form-error-title" className="font-semibold">Please review these fields</p>
                                    <ul className="mt-2 list-inside list-disc space-y-1">
                                        {Object.entries(form.errors).map(([field, message]) => (
                                            <li key={field}>
                                                {errorFieldIds[field]
                                                    ? <a className="underline underline-offset-2" href={`#${errorFieldIds[field]}`}>{message}</a>
                                                    : message}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            <div className="space-y-2">
                                <Label htmlFor="user-name">Name <span aria-hidden="true" className="text-red-600">*</span></Label>
                                <Input
                                    id="user-name"
                                    value={form.data.name}
                                    onChange={(event) => form.setData('name', event.target.value)}
                                    aria-invalid={Boolean(form.errors.name)}
                                    aria-describedby={form.errors.name ? 'user-name-error' : undefined}
                                    required
                                />
                                {form.errors.name && <p id="user-name-error" className="text-sm text-red-700">{form.errors.name}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="user-email">Email <span aria-hidden="true" className="text-red-600">*</span></Label>
                                <Input
                                    id="user-email"
                                    type="email"
                                    value={form.data.email}
                                    onChange={(event) => form.setData('email', event.target.value)}
                                    aria-invalid={Boolean(form.errors.email)}
                                    aria-describedby={form.errors.email ? 'user-email-error' : undefined}
                                    required
                                />
                                {form.errors.email && <p id="user-email-error" className="text-sm text-red-700">{form.errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="user-password">
                                    {editingUser ? 'New password' : 'Password'}
                                    {!editingUser && <span aria-hidden="true" className="text-red-600"> *</span>}
                                </Label>
                                <Input
                                    id="user-password"
                                    type="password"
                                    autoComplete="new-password"
                                    value={form.data.password}
                                    onChange={(event) => form.setData('password', event.target.value)}
                                    aria-invalid={Boolean(form.errors.password)}
                                    aria-describedby={describedBy(
                                        editingUser ? 'user-password-hint' : undefined,
                                        form.errors.password ? 'user-password-error' : undefined,
                                    )}
                                    required={!editingUser}
                                />
                                {editingUser && <p id="user-password-hint" className="text-xs text-slate-500">Leave blank to keep the current password.</p>}
                                {form.errors.password && <p id="user-password-error" className="text-sm text-red-700">{form.errors.password}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="user-role">Role <span aria-hidden="true" className="text-red-600">*</span></Label>
                                <Select
                                    value={String(form.data.role_id)}
                                    onValueChange={(value) => form.setData('role_id', value)}
                                    disabled={isEditingSelf}
                                >
                                    <SelectTrigger
                                        id="user-role"
                                        aria-invalid={Boolean(form.errors.role_id)}
                                        aria-describedby={describedBy(
                                            isEditingSelf ? 'user-role-hint' : undefined,
                                            form.errors.role_id ? 'user-role-error' : undefined,
                                        )}
                                    >
                                        <SelectValue placeholder="Select a role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((role) => <SelectItem key={role.id} value={String(role.id)}>{role.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                {isEditingSelf && <p id="user-role-hint" className="text-xs text-slate-500">Your own role cannot be changed here.</p>}
                                {form.errors.role_id && <p id="user-role-error" className="text-sm text-red-700">{form.errors.role_id}</p>}
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm text-slate-700" htmlFor="user-active">
                                    <Checkbox
                                        id="user-active"
                                        checked={form.data.active}
                                        disabled={isEditingSelf}
                                        aria-invalid={Boolean(form.errors.active)}
                                        aria-describedby={describedBy(
                                            isEditingSelf ? 'user-active-hint' : undefined,
                                            form.errors.active ? 'user-active-error' : undefined,
                                        )}
                                        onCheckedChange={(checked) => form.setData('active', checked)}
                                    />
                                    Active
                                </label>
                                {isEditingSelf && <p id="user-active-hint" className="mt-1 text-xs text-slate-500">You cannot deactivate your own account.</p>}
                                {form.errors.active && <p id="user-active-error" className="mt-1 text-sm text-red-700">{form.errors.active}</p>}
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" className="flex-1" disabled={form.processing}>
                                    {editingUser ? <Pencil className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                                    {form.processing ? 'Saving...' : editingUser ? 'Save changes' : 'Create user'}
                                </Button>
                                {editingUser && (
                                    <Button type="button" variant="secondary" disabled={form.processing} onClick={resetEditor}>
                                        <X className="h-4 w-4" aria-hidden="true" />
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="border-b border-slate-100">
                        <CardTitle>Users</CardTitle>
                        <CardDescription>{users.data.length} user{users.data.length === 1 ? '' : 's'} in this view</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-24 text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.data.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarFallback>{user.name?.charAt(0)?.toUpperCase()}</AvatarFallback>
                                                </Avatar>
                                                <span className="font-medium text-slate-900">{user.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-slate-500">{user.email}</TableCell>
                                        <TableCell>{user.role?.name || 'No role'}</TableCell>
                                        <TableCell>
                                            <Badge variant={user.active ? 'success' : 'secondary'}>{user.active ? 'Active' : 'Inactive'}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end gap-1">
                                                <Button type="button" variant="ghost" size="icon" aria-label={`Edit ${user.name}`} onClick={() => editUser(user)}>
                                                    <Pencil className="h-4 w-4 text-slate-600" aria-hidden="true" />
                                                </Button>
                                                {user.id !== currentUserId && (
                                                    <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${user.name}`} onClick={() => removeUser(user)}>
                                                        <Trash2 className="h-4 w-4 text-red-600" aria-hidden="true" />
                                                    </Button>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
