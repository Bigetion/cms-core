import { useForm } from '@inertiajs/react';
import { KeyRound, UserRound } from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Button } from '../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../Components/UI/card';
import { Input } from '../../Components/UI/input';
import { Label } from '../../Components/UI/label';

export default function Profile({ user }) {
    const profileForm = useForm({
        name: user.name,
        email: user.email,
    });
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    function updateProfile(event) {
        event.preventDefault();
        profileForm.patch('/admin/profile');
    }

    function updatePassword(event) {
        event.preventDefault();
        passwordForm.put('/admin/profile/password', {
            onSuccess: () => passwordForm.reset(),
        });
    }

    return (
        <AdminLayout title="Account settings">
            <div className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-blue-700">Your account</p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">Account settings</h1>
                    <p className="mt-2 text-sm text-slate-500">Update your personal details and keep your password secure.</p>
                </div>
                <div className="grid gap-6 xl:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <span className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
                                    <UserRound className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <CardTitle>Profile details</CardTitle>
                                    <CardDescription>Change the name and email used for your account.</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-5" onSubmit={updateProfile}>
                                <div className="space-y-2">
                                    <Label htmlFor="profile-name">Name</Label>
                                    <Input
                                        id="profile-name"
                                        autoComplete="name"
                                        required
                                        aria-invalid={Boolean(profileForm.errors.name)}
                                        aria-describedby={profileForm.errors.name ? 'profile-name-error' : undefined}
                                        value={profileForm.data.name}
                                        onChange={(event) => profileForm.setData('name', event.target.value)}
                                    />
                                    {profileForm.errors.name && <p id="profile-name-error" className="text-sm text-red-600">{profileForm.errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="profile-email">Email</Label>
                                    <Input
                                        id="profile-email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        aria-invalid={Boolean(profileForm.errors.email)}
                                        aria-describedby={profileForm.errors.email ? 'profile-email-error' : undefined}
                                        value={profileForm.data.email}
                                        onChange={(event) => profileForm.setData('email', event.target.value)}
                                    />
                                    {profileForm.errors.email && <p id="profile-email-error" className="text-sm text-red-600">{profileForm.errors.email}</p>}
                                </div>
                                <Button type="submit" disabled={profileForm.processing}>
                                    {profileForm.processing ? 'Saving...' : 'Save profile'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <span className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
                                    <KeyRound className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <CardTitle>Change password</CardTitle>
                                    <CardDescription>Confirm your current password before choosing a new one.</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-5" onSubmit={updatePassword}>
                                <div className="space-y-2">
                                    <Label htmlFor="current-password">Current password</Label>
                                    <Input
                                        id="current-password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        aria-invalid={Boolean(passwordForm.errors.current_password)}
                                        aria-describedby={passwordForm.errors.current_password ? 'current-password-error' : undefined}
                                        value={passwordForm.data.current_password}
                                        onChange={(event) => passwordForm.setData('current_password', event.target.value)}
                                    />
                                    {passwordForm.errors.current_password && <p id="current-password-error" className="text-sm text-red-600">{passwordForm.errors.current_password}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new-password">New password</Label>
                                    <Input
                                        id="new-password"
                                        type="password"
                                        autoComplete="new-password"
                                        required
                                        aria-invalid={Boolean(passwordForm.errors.password)}
                                        aria-describedby={passwordForm.errors.password ? 'new-password-error' : undefined}
                                        value={passwordForm.data.password}
                                        onChange={(event) => passwordForm.setData('password', event.target.value)}
                                    />
                                    {passwordForm.errors.password && <p id="new-password-error" className="text-sm text-red-600">{passwordForm.errors.password}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password-confirmation">Confirm new password</Label>
                                    <Input
                                        id="password-confirmation"
                                        type="password"
                                        autoComplete="new-password"
                                        required
                                        aria-invalid={Boolean(passwordForm.errors.password_confirmation)}
                                        aria-describedby={passwordForm.errors.password_confirmation ? 'password-confirmation-error' : undefined}
                                        value={passwordForm.data.password_confirmation}
                                        onChange={(event) => passwordForm.setData('password_confirmation', event.target.value)}
                                    />
                                    {passwordForm.errors.password_confirmation && <p id="password-confirmation-error" className="text-sm text-red-600">{passwordForm.errors.password_confirmation}</p>}
                                </div>
                                <Button type="submit" disabled={passwordForm.processing}>
                                    {passwordForm.processing ? 'Updating...' : 'Update password'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
