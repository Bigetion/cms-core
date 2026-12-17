import { Head, Link, useForm, usePage } from '@inertiajs/react';
import Layout from './Layout';
import { Button } from '../../../Components/UI/button';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Textarea } from '../../../Components/UI/textarea';
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact({ settings }) {
    const form = useForm({ name: '', email: '', phone: '', subject: '', message: '' });
    const { flash } = usePage().props;
    const phoneNumber = settings?.contact_phone?.replace(/[^\d+]/g, '');

    function submit(event) {
        event.preventDefault();
        form.post('/kontak-kami', { onSuccess: () => form.reset() });
    }

    return (
        <Layout settings={settings}>
            <Head title="Kontak Tirta Lembah">
                <meta name="description" content="Hubungi Tirta Lembah melalui formulir kontak untuk bertanya tentang produk dan kemasan." />
            </Head>
            <main>
                <section className="border-b border-blue-100 bg-[#eff7ff]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Kontak Tirta Lembah</p>
                        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">Kami siap mendengar pertanyaan Anda.</h1>
                        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                            Kirim pertanyaan tentang produk, ukuran, atau kemasan Tirta Lembah melalui formulir berikut.
                        </p>
                    </div>
                </section>

                <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[minmax(0,1fr)_340px]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-950">Kirim pesan</h2>
                            <p className="mt-1 text-sm text-slate-500">Kolom bertanda * wajib diisi. Data Anda hanya digunakan untuk menanggapi pesan ini.</p>
                        </div>
                        {flash?.success && (
                            <div role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                                {flash.success}
                            </div>
                        )}
                        <form onSubmit={submit} className="mt-6 grid gap-5 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="contact-name">Nama <span className="text-red-600">*</span></Label>
                                <Input id="contact-name" autoComplete="name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} aria-invalid={Boolean(form.errors.name)} aria-describedby={form.errors.name ? 'contact-name-error' : undefined} />
                                {form.errors.name && <p id="contact-name-error" className="text-sm text-red-600">{form.errors.name}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-email">Email <span className="text-red-600">*</span></Label>
                                <Input id="contact-email" type="email" autoComplete="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} aria-invalid={Boolean(form.errors.email)} aria-describedby={form.errors.email ? 'contact-email-error' : undefined} />
                                {form.errors.email && <p id="contact-email-error" className="text-sm text-red-600">{form.errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-phone">Nomor telepon</Label>
                                <Input id="contact-phone" type="tel" autoComplete="tel" value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} aria-invalid={Boolean(form.errors.phone)} aria-describedby={form.errors.phone ? 'contact-phone-error' : undefined} />
                                {form.errors.phone && <p id="contact-phone-error" className="text-sm text-red-600">{form.errors.phone}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact-subject">Subjek <span className="text-red-600">*</span></Label>
                                <Input id="contact-subject" value={form.data.subject} onChange={(event) => form.setData('subject', event.target.value)} aria-invalid={Boolean(form.errors.subject)} aria-describedby={form.errors.subject ? 'contact-subject-error' : undefined} />
                                {form.errors.subject && <p id="contact-subject-error" className="text-sm text-red-600">{form.errors.subject}</p>}
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="contact-message">Pesan <span className="text-red-600">*</span></Label>
                                <Textarea id="contact-message" className="min-h-36" value={form.data.message} onChange={(event) => form.setData('message', event.target.value)} aria-invalid={Boolean(form.errors.message)} aria-describedby={form.errors.message ? 'contact-message-error' : undefined} />
                                {form.errors.message && <p id="contact-message-error" className="text-sm text-red-600">{form.errors.message}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <Button type="submit" className="bg-blue-800 hover:bg-blue-900" disabled={form.processing}>
                                    <Send className="h-4 w-4" aria-hidden="true" />
                                    {form.processing ? 'Mengirim…' : 'Kirim pesan'}
                                </Button>
                            </div>
                        </form>
                    </div>

                    <aside className="space-y-4">
                        <div className="rounded-3xl bg-blue-950 p-6 text-white">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-300">Informasi</p>
                            <h2 className="mt-2 text-xl font-bold">Tanya seputar produk Tirta Lembah.</h2>
                            <p className="mt-3 text-sm leading-6 text-blue-100/80">Sampaikan pertanyaan mengenai pilihan kemasan, ukuran, atau informasi produk.</p>
                            <Link href="/produk" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-blue-950 transition-colors hover:bg-blue-50">
                                Lihat katalog <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                        </div>
                        {(settings?.contact_email || settings?.contact_phone || settings?.address) && (
                            <div className="rounded-3xl border border-slate-200 bg-white p-6">
                                <h2 className="font-bold text-slate-950">Informasi kontak</h2>
                                <div className="mt-5 space-y-4 text-sm">
                                {settings?.contact_email && (
                                    <a href={`mailto:${settings.contact_email}`} className="flex items-start gap-3 text-slate-600 hover:text-blue-800">
                                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                                        <span className="break-all">{settings.contact_email}</span>
                                    </a>
                                )}
                                {settings?.contact_phone && (
                                    <a href={`tel:${phoneNumber}`} className="flex items-start gap-3 text-slate-600 hover:text-blue-800">
                                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                                        <span>{settings.contact_phone}</span>
                                    </a>
                                )}
                                {settings?.address && (
                                    <p className="flex items-start gap-3 leading-6 text-slate-600">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                                        <span>{settings.address}</span>
                                    </p>
                                )}
                                </div>
                            </div>
                        )}
                    </aside>
                </section>
            </main>
        </Layout>
    );
}
