import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, KeyRound } from 'lucide-react';
import { Button } from '../../Components/UI/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../Components/UI/card';
import { Input } from '../../Components/UI/input';
import { Label } from '../../Components/UI/label';

export default function ResetPassword({ app, email, token, flash }) {
    const form = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    function submit(event) {
        event.preventDefault();
        form.post('/reset-password');
    }

    return (
        <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-12">
            <div className="w-full max-w-md">
                <div className="mb-6 flex items-center justify-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-sm font-bold text-white shadow-lg shadow-blue-200">C</span>
                    <span className="text-lg font-bold tracking-tight text-slate-950">{app?.name || 'CoreCMS'}</span>
                </div>
                <Card className="shadow-xl shadow-slate-200/60">
                    <CardHeader className="pb-5 text-center">
                        <span className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
                            <KeyRound className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <CardTitle className="text-xl">Choose a new password</CardTitle>
                        <CardDescription>Use a new password with at least 8 characters.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {flash?.success && (
                            <p className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800" role="status">
                                {flash.success}
                            </p>
                        )}
                        <form className="space-y-5" onSubmit={submit}>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    aria-invalid={Boolean(form.errors.email)}
                                    aria-describedby={form.errors.email ? 'reset-email-error' : undefined}
                                    value={form.data.email}
                                    onChange={(event) => form.setData('email', event.target.value)}
                                />
                                {form.errors.email && <p id="reset-email-error" className="text-sm text-red-600">{form.errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">New password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    aria-invalid={Boolean(form.errors.password)}
                                    aria-describedby={form.errors.password ? 'reset-password-error' : undefined}
                                    value={form.data.password}
                                    onChange={(event) => form.setData('password', event.target.value)}
                                />
                                {form.errors.password && <p id="reset-password-error" className="text-sm text-red-600">{form.errors.password}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password_confirmation">Confirm new password</Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    aria-invalid={Boolean(form.errors.password_confirmation)}
                                    aria-describedby={form.errors.password_confirmation ? 'reset-confirmation-error' : undefined}
                                    value={form.data.password_confirmation}
                                    onChange={(event) => form.setData('password_confirmation', event.target.value)}
                                />
                                {form.errors.password_confirmation && <p id="reset-confirmation-error" className="text-sm text-red-600">{form.errors.password_confirmation}</p>}
                            </div>
                            <Button type="submit" className="w-full" disabled={form.processing}>
                                <KeyRound className="h-4 w-4" aria-hidden="true" />
                                {form.processing ? 'Updating password...' : 'Reset password'}
                            </Button>
                        </form>
                        <Link href="/login" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950">
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            Back to sign in
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
