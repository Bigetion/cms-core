import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../../../Components/UI/button';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Textarea } from '../../../Components/UI/textarea';
import Layout from './Layout';

export default function Contact({ settings }) {
    const form = useForm({ name: '', email: '', phone: '', subject: '', message: '' });
    const { flash } = usePage().props;

    function submit(event) {
        event.preventDefault();
        form.post('/kontak', { onSuccess: () => form.reset() });
    }

    return (
        <Layout settings={settings}>
            <Head title="Kontak Lentera Energi">
                <meta name="description" content="Diskusikan kebutuhan energi dan keberlanjutan dengan Lentera Energi." />
            </Head>
            <main>
                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Kontak</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">Mari mulai dari percakapan yang tepat.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Sampaikan konteks organisasi, kebutuhan utama, dan waktu yang nyaman untuk berdiskusi.</p>
                    </div>
                </section>
                <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[1fr_340px]">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
                        {flash?.success && (
                            <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                                {flash.success}
                            </div>
                        )}
                        <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="contact-name">Nama *</Label>
                                <Input id="contact-name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} aria-invalid={Boolean(form.errors.name)} />
                                {form.errors.name && <p className="text-sm text-red-600">{form.errors.name}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-email">Email *</Label>
                                <Input id="contact-email" type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} aria-invalid={Boolean(form.errors.email)} />
                                {form.errors.email && <p className="text-sm text-red-600">{form.errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-phone">Telepon</Label>
                                <Input id="contact-phone" type="tel" value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-subject">Subjek *</Label>
                                <Input id="contact-subject" value={form.data.subject} onChange={(event) => form.setData('subject', event.target.value)} aria-invalid={Boolean(form.errors.subject)} />
                                {form.errors.subject && <p className="text-sm text-red-600">{form.errors.subject}</p>}
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="contact-message">Pesan *</Label>
                                <Textarea id="contact-message" className="min-h-36" value={form.data.message} onChange={(event) => form.setData('message', event.target.value)} aria-invalid={Boolean(form.errors.message)} />
                                {form.errors.message && <p className="text-sm text-red-600">{form.errors.message}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <Button type="submit" disabled={form.processing} className="bg-blue-950 hover:bg-blue-900">
                                    <Send className="h-4 w-4" aria-hidden="true" /> {form.processing ? 'Mengirim…' : 'Kirim pesan'}
                                </Button>
                            </div>
                        </form>
                    </div>
                    <aside className="space-y-4">
                        <div className="rounded-2xl bg-blue-950 p-6 text-white">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Informasi kontak</p>
                            <h2 className="mt-2 text-xl font-semibold">Kanal resmi perusahaan</h2>
                            <div className="mt-5 space-y-4 text-sm">
                                {settings?.contact_email && (
                                    <a href={`mailto:${settings.contact_email}`} className="flex items-start gap-3 text-blue-100 hover:text-white">
                                        <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                        <span className="break-all">{settings.contact_email}</span>
                                    </a>
                                )}
                                {settings?.contact_phone && (
                                    <a href={`tel:${settings.contact_phone.replace(/[^\d+]/g, '')}`} className="flex items-start gap-3 text-blue-100 hover:text-white">
                                        <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                        <span>{settings.contact_phone}</span>
                                    </a>
                                )}
                                {settings?.address && (
                                    <p className="flex items-start gap-3 leading-6 text-blue-100">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                        <span>{settings.address}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                        <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 font-semibold text-blue-950 hover:border-blue-950">
                            Lihat layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </aside>
                </section>
            </main>
        </Layout>
    );
}
