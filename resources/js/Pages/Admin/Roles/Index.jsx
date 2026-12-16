import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../Components/UI/card';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Textarea } from '../../../Components/UI/textarea';
import { Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';

export default function Index({ roles, permissions }) {
    const [editingRole, setEditingRole] = useState(null);
    const [confirmingRoleId, setConfirmingRoleId] = useState(null);
    const [actionError, setActionError] = useState('');
    const form = useForm({
        name: '',
        description: '',
        permissions: [],
    });

    const permissionGroups = permissions.reduce((groups, permission) => {
        if (!groups[permission.group]) {
            groups[permission.group] = [];
        }

        groups[permission.group].push(permission);

        return groups;
    }, {});
    const permissionErrors = Object.entries(form.errors)
        .filter(([field]) => field.startsWith('permissions.'))
        .map(([, message]) => message);

    function submit(event) {
        event.preventDefault();
        setActionError('');

        const options = {
            onSuccess: () => {
                form.reset();
                setEditingRole(null);
            },
        };

        if (editingRole) {
            form.put(`/admin/roles/${editingRole.id}`, options);
            return;
        }

        form.post('/admin/roles', options);
    }

    function editRole(role) {
        setEditingRole(role);
        setActionError('');
        form.clearErrors();
        form.setData({
            name: role.name,
            description: role.description || '',
            permissions: role.permissions
                .filter((rolePermission) => permissions.some((permission) => permission.id === rolePermission.id))
                .map((permission) => permission.id),
        });
    }

    function cancelEditing() {
        setEditingRole(null);
        form.reset();
        form.clearErrors();
    }

    function togglePermission(permissionId, checked) {
        const selectedPermissions = form.data.permissions.filter((id) => id !== permissionId);

        if (checked) {
            selectedPermissions.push(permissionId);
        }

        form.setData('permissions', selectedPermissions);
    }

    function deleteRole(role) {
        setActionError('');
        router.delete(`/admin/roles/${role.id}`, {
            onSuccess: () => {
                setConfirmingRoleId(null);
                if (editingRole?.id === role.id) {
                    cancelEditing();
                }
            },
            onError: (errors) => {
                setActionError(errors.role || 'The role could not be deleted.');
            },
        });
    }

    return (
        <AdminLayout title="Roles & Permissions">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Access control</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Roles & Permissions</h1>
                <p className="mt-1 text-sm text-slate-500">Control which parts of CoreCMS each team role can access.</p>
            </div>

            {actionError && (
                <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
                    {actionError}
                </div>
            )}

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(320px,400px)_minmax(0,1fr)]">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700">
                                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                                <CardTitle>{editingRole ? 'Edit role' : 'Create role'}</CardTitle>
                                <CardDescription>
                                    {editingRole ? `Update ${editingRole.name} access.` : 'Create a reusable permission profile.'}
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-5" onSubmit={submit}>
                            {form.errors.role && <p className="text-sm text-red-600" role="alert">{form.errors.role}</p>}
                            <div className="space-y-2">
                                <Label htmlFor="role-name">Role name</Label>
                                <Input
                                    id="role-name"
                                    value={form.data.name}
                                    onChange={(event) => form.setData('name', event.target.value)}
                                    aria-invalid={Boolean(form.errors.name)}
                                    aria-describedby={form.errors.name ? 'role-name-error' : undefined}
                                />
                                {form.errors.name && <p id="role-name-error" className="text-sm text-red-600">{form.errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="role-description">Description</Label>
                                <Textarea
                                    id="role-description"
                                    rows={3}
                                    value={form.data.description}
                                    onChange={(event) => form.setData('description', event.target.value)}
                                    aria-invalid={Boolean(form.errors.description)}
                                    aria-describedby={form.errors.description ? 'role-description-error' : undefined}
                                />
                                {form.errors.description && <p id="role-description-error" className="text-sm text-red-600">{form.errors.description}</p>}
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900">Permissions</h2>
                                    <p className="mt-1 text-xs text-slate-500">You can only grant permissions already assigned to your own role.</p>
                                </div>
                                {form.errors.permissions && <p className="text-sm text-red-600" role="alert">{form.errors.permissions}</p>}
                                {permissionErrors.map((message, index) => (
                                    <p className="text-sm text-red-600" role="alert" key={`permission-error-${index}`}>{message}</p>
                                ))}
                                {Object.entries(permissionGroups).map(([group, groupPermissions]) => (
                                    <fieldset className="rounded-lg border border-slate-200 p-3" key={group}>
                                        <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{group}</legend>
                                        <div className="space-y-2">
                                            {groupPermissions.map((permission) => {
                                                const id = `permission-${permission.id}`;

                                                return (
                                                    <div className="flex items-start gap-3" key={permission.id}>
                                                        <Checkbox
                                                            id={id}
                                                            aria-label={permission.name}
                                                            checked={form.data.permissions.includes(permission.id)}
                                                            onCheckedChange={(checked) => togglePermission(permission.id, checked === true)}
                                                        />
                                                        <label htmlFor={id} className="min-w-0 cursor-pointer text-sm text-slate-800">
                                                            <span className="block font-medium">{permission.name}</span>
                                                            <span className="block break-all text-xs text-slate-500">{permission.slug}</span>
                                                        </label>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </fieldset>
                                ))}
                                {permissions.length === 0 && (
                                    <p className="rounded-lg border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                                        Your role has no assignable permissions.
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button type="submit" disabled={form.processing}>
                                    {editingRole ? <Pencil className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                                    {form.processing ? 'Saving…' : editingRole ? 'Save changes' : 'Create role'}
                                </Button>
                                {editingRole && (
                                    <Button type="button" variant="secondary" onClick={cancelEditing}>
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
                        <CardTitle>Available roles</CardTitle>
                        <CardDescription>{roles.length} role{roles.length === 1 ? '' : 's'} configured</CardDescription>
                    </CardHeader>
                    <CardContent className="divide-y divide-slate-100 p-0">
                        {roles.map((role) => {
                            const protectedPermissions = role.permissions.filter(
                                (rolePermission) => !permissions.some((permission) => permission.id === rolePermission.id),
                            );
                            const cannotDelete = role.slug === 'super-admin' || role.users_count > 0;

                            return (
                                <article className="p-5" key={role.id}>
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h2 className="font-semibold text-slate-950">{role.name}</h2>
                                                {role.slug === 'super-admin' && <Badge variant="secondary">Protected</Badge>}
                                            </div>
                                            <p className="mt-1 break-all text-xs text-slate-500">{role.slug}</p>
                                            {role.description && <p className="mt-2 text-sm text-slate-600">{role.description}</p>}
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                <Badge variant="secondary">{role.users_count} user{role.users_count === 1 ? '' : 's'}</Badge>
                                                <Badge variant="secondary">{role.permissions.length} permission{role.permissions.length === 1 ? '' : 's'}</Badge>
                                            </div>
                                            {protectedPermissions.length > 0 && (
                                                <p className="mt-3 text-xs text-slate-500">
                                                    {protectedPermissions.length} permission{protectedPermissions.length === 1 ? '' : 's'} outside your access will remain unchanged.
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="sm"
                                                disabled={role.slug === 'super-admin'}
                                                title={role.slug === 'super-admin' ? 'The Super Admin role is protected' : 'Edit role'}
                                                onClick={() => editRole(role)}
                                            >
                                                <Pencil className="h-4 w-4" aria-hidden="true" />
                                                Edit
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`Delete ${role.name}`}
                                                title={role.slug === 'super-admin' ? 'The Super Admin role is protected' : role.users_count > 0 ? 'Role is assigned to users' : 'Delete role'}
                                                disabled={cannotDelete}
                                                onClick={() => {
                                                    setActionError('');
                                                    setConfirmingRoleId(role.id);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4 text-red-600" aria-hidden="true" />
                                            </Button>
                                        </div>
                                    </div>

                                    {confirmingRoleId === role.id && (
                                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
                                            <p className="text-sm text-red-900">Delete {role.name}? This cannot be undone.</p>
                                            <div className="flex gap-2">
                                                <Button type="button" variant="secondary" size="sm" onClick={() => setConfirmingRoleId(null)}>Cancel</Button>
                                                <Button type="button" variant="destructive" size="sm" onClick={() => deleteRole(role)}>Delete role</Button>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
