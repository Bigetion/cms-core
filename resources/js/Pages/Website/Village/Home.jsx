import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays, FileText, Landmark, MapPinned, MessageSquareText, UsersRound } from 'lucide-react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

const publicInformation = [
    { title: 'Profil desa', description: 'Sejarah, wilayah, dan potensi lokal.', href: '/profil-desa', icon: MapPinned },
    { title: 'Informasi publik', description: 'Dokumen dan laporan yang telah diverifikasi.', href: '/data-publik', icon: FileText },
    { title: 'Hubungi kantor', description: 'Alamat dan kanal komunikasi resmi.', href: '/kontak', icon: MessageSquareText },
];

export default function Home({ settings, services, announcements }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title={settings?.website_name || 'Desa Wana Asri'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main className="bg-[#f5f8f3] text-slate-950">
                <div className="border-b border-emerald-950/10 bg-[#123b28] text-white">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs md:px-6">
                        <p className="font-semibold uppercase tracking-[0.12em]">Pemerintah Desa Wana Asri</p>
                        <p className="text-emerald-100">Contoh desa fiktif - ganti dengan data resmi sebelum digunakan</p>
                    </div>
                </div>

                <section className="relative overflow-hidden bg-[#e6efe4]">
                    <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full border border-emerald-900/10" aria-hidden="true" />
                    <div className="absolute right-8 top-16 h-64 w-64 rounded-full border border-emerald-900/10" aria-hidden="true" />
                    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                        <div>
                            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-900">
                                <Landmark className="h-4 w-4" aria-hidden="true" /> Portal informasi dan pelayanan
                            </p>
                            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#123b28] md:text-6xl">
                                Dekat dengan warga, terbuka untuk semua.
                            </h1>
                            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                                Temukan layanan, pengumuman, dan informasi publik Desa Wana Asri dalam satu tempat. Seluruh contoh data di halaman ini perlu diganti dan diverifikasi.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#14532d] px-5 font-semibold text-white transition-colors hover:bg-[#103f23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532d]">
                                    Lihat layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href="/pengumuman" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-emerald-900/30 bg-white/70 px-5 font-semibold text-[#123b28] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532d]">
                                    Pengumuman <CalendarDays className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-xl shadow-emerald-950/5 md:p-7">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Informasi kantor desa</p>
                                        <p className="mt-2 text-lg font-semibold text-slate-900">Kami siap membantu warga.</p>
                                    </div>
                                    <Landmark className="h-7 w-7 text-emerald-800" aria-hidden="true" />
                                </div>
                                <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 text-sm">
                                    <div>
                                        <p className="font-semibold text-slate-900">Alamat</p>
                                        <p className="mt-1 leading-6 text-slate-600">{settings?.address || 'Lengkapi alamat kantor desa'}</p>
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <p className="font-semibold text-slate-900">Telepon</p>
                                            <p className="mt-1 text-slate-600">{settings?.contact_phone || 'Tambahkan nomor resmi'}</p>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">Email</p>
                                            <p className="mt-1 break-all text-slate-600">{settings?.contact_email || 'Tambahkan email resmi'}</p>
                                        </div>
                                    </div>
                                </div>
                                <Link href="/kontak" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                    Lihat kontak resmi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <div className="absolute -bottom-5 -left-5 hidden rounded-xl bg-[#b45309] p-4 text-white shadow-lg sm:block">
                                <UsersRound className="h-6 w-6" aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Akses layanan</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Mulai dari kebutuhan Anda.</h2>
                        </div>
                        <Link href="/layanan" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                            Semua layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {services.map((service, index) => (
                            <article key={service.id} className="rounded-xl border border-emerald-950/10 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:p-6">
                                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-100 text-emerald-900"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                                <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-800">Layanan 0{index + 1}</p>
                                <h3 className="mt-2 text-lg font-semibold">{service.title}</h3>
                                <p className="mt-2 text-xs font-medium text-slate-500">{service.subtitle}</p>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{service.excerpt}</p>
                                <Link href={`/layanan/${service.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Baca persyaratan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="border-y border-emerald-950/10 bg-white">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.7fr_1.3fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Kabar dan agenda</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Informasi terbaru desa.</h2>
                            <p className="mt-4 text-sm leading-6 text-slate-600">Periksa tanggal, narahubung, dan sumber sebelum mengumumkan informasi kepada masyarakat.</p>
                            <Link href="/pengumuman" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                Lihat semua pengumuman <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="divide-y divide-slate-200">
                            {announcements.map((announcement) => (
                                <article key={announcement.id} className="py-4 first:pt-0 last:pb-0">
                                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-800">
                                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                                        <time dateTime={announcement.event_at || announcement.published_at}>{formatDate(announcement.event_at || announcement.published_at)}</time>
                                        {announcement.subtitle && <span className="rounded-full bg-emerald-50 px-2.5 py-1">{announcement.subtitle}</span>}
                                    </div>
                                    <h3 className="mt-2 text-lg font-semibold leading-snug hover:text-emerald-800">
                                        <Link href={`/pengumuman/${announcement.slug}`}>{announcement.title}</Link>
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{announcement.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Informasi desa</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Kenali desa dan layanan publik.</h2>
                        </div>
                        <MapPinned className="h-8 w-8 text-emerald-800" aria-hidden="true" />
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {publicInformation.map(({ title, description, href, icon: Icon }) => (
                            <Link key={href} href={href} className="group rounded-xl border border-emerald-950/10 bg-white p-5 transition-colors hover:border-emerald-700 md:p-6">
                                <Icon className="h-6 w-6 text-emerald-800" aria-hidden="true" />
                                <h3 className="mt-5 text-lg font-semibold group-hover:text-emerald-800">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                                <span className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-emerald-800">
                                    Buka informasi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </WebsiteLayout>
    );
}
