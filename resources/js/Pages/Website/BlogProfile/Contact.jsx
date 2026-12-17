import { Head, useForm, usePage } from '@inertiajs/react';
import { Mail, Send } from 'lucide-react';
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
            <Head title="Kontak Jurnal Senja">
                <meta name="description" content="Hubungi Jurnal Senja untuk masukan dan komunikasi." />
            </Head>
            <main>
                <section className="bg-[#292929] text-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f6d7cc]">Kontak</p>
                        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">Kirim pesan atau cerita singkat.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#d6d0c6]">Gunakan formulir untuk menyampaikan masukan, ide tulisan, atau komunikasi lainnya.</p>
                    </div>
                </section>
                <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[1fr_340px]">
                    <div className="rounded-xl border border-[#d9d4ca] bg-white p-5 md:p-8">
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
                                <Button type="submit" disabled={form.processing} className="bg-[#292929] hover:bg-[#3f3f3f]">
                                    <Send className="h-4 w-4" aria-hidden="true" /> {form.processing ? 'Mengirim…' : 'Kirim pesan'}
                                </Button>
                            </div>
                        </form>
                    </div>
                    <aside className="rounded-xl bg-[#292929] p-6 text-white">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f6d7cc]">Kontak</p>
                        <p className="mt-5 text-sm leading-6 text-[#d6d0c6]">Gunakan email untuk komunikasi yang lebih panjang atau untuk mengirim sumber tulisan.</p>
                        {settings?.contact_email && (
                            <a href={`mailto:${settings.contact_email}`} className="mt-5 flex items-start gap-3 text-sm text-[#d6d0c6] hover:text-white">
                                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <span className="break-all">{settings.contact_email}</span>
                            </a>
                        )}
                    </aside>
                </section>
            </main>
        </Layout>
    );
}
