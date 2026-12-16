import { Link, useForm } from '@inertiajs/react';
import { LockKeyhole, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../Components/UI/card';
import { Input } from '../../Components/UI/input';
import { Label } from '../../Components/UI/label';
import { Checkbox } from '../../Components/UI/checkbox';
import { Button } from '../../Components/UI/button';

export default function Login({ app, flash }) {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event) {
        event.preventDefault();
        form.post('/login');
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
                        <span className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600"><LockKeyhole className="h-5 w-5" /></span>
                        <CardTitle className="text-xl">Welcome back</CardTitle>
                        <CardDescription>Sign in to manage your website.</CardDescription>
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
                                <Input id="email" type="email" autoComplete="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} placeholder="you@example.com" />
                                {form.errors.email && <p className="text-sm text-red-600">{form.errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" autoComplete="current-password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} />
                                {form.errors.password && <p className="text-sm text-red-600">{form.errors.password}</p>}
                            </div>
                            <div className="flex items-center justify-between gap-4">
                                <label className="flex items-center gap-2 text-sm text-slate-600">
                                    <Checkbox checked={form.data.remember} onCheckedChange={(checked) => form.setData('remember', checked)} />
                                    Remember me
                                </label>
                                <Link href="/forgot-password" className="text-sm font-medium text-blue-700 hover:text-blue-800">
                                    Forgot password?
                                </Link>
                            </div>
                            <Button type="submit" className="w-full" disabled={form.processing}>
                                Sign in <ArrowRight className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
