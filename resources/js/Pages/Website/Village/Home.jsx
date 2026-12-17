import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarDays,
    ChevronRight,
    FileText,
    Landmark,
    MapPinned,
    MessageSquareText,
    UsersRound,
} from 'lucide-react';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

const publicLinks = [
    { title: 'Profil desa', description: 'Sejarah, wilayah, dan arah pembangunan.', href: '/profil-desa', icon: MapPinned },
    { title: 'Pemerintahan', description: 'Struktur dan fungsi perangkat desa.', href: '/pemerintahan', icon: Landmark },
    { title: 'Data publik', description: 'Anggaran, laporan, dan regulasi.', href: '/data-publik', icon: FileText },
];

export default function Home({ settings, services, announcements, team, gallery, stats, profileUrl }) {
    return (
        <Layout settings={settings}>
            <Head title={settings?.website_name || 'Desa Wana Asri'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main>
                <section className="relative overflow-hidden bg-[#e8f1e6]">
                    <div className="absolute -right-32 -top-24 h-[32rem] w-[32rem] rounded-full border border-emerald-900/10" aria-hidden="true" />
                    <div className="absolute right-16 top-24 h-64 w-64 rounded-full border border-emerald-900/10" aria-hidden="true" />
                    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
                        <div>
                            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-900">
                                <Landmark className="h-4 w-4" aria-hidden="true" /> Portal informasi dan pelayanan
                            </p>
                            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">
                                Informasi desa yang jelas, layanan yang dekat.
                            </h1>
                            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                                Temukan profil, layanan, pengumuman, potensi, dan dokumen publik Desa Wana Asri dalam satu portal.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-950 px-5 font-semibold text-white hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-950">
                                    Lihat layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href={profileUrl} className="inline-flex min-h-12 items-center gap-2 rounded-md border border-emerald-900/30 bg-white/70 px-5 font-semibold text-emerald-950 hover:bg-white">
                                    Profil desa <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <p className="mt-6 text-xs leading-5 text-slate-500">Contoh portal desa fiktif. Semua data dan dokumen perlu diganti dengan sumber resmi.</p>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-xl shadow-emerald-950/5 md:p-7">
                                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Informasi kantor desa</p>
                                        <p className="mt-2 text-lg font-semibold text-slate-950">Jam dan kanal layanan</p>
                                    </div>
                                    <Landmark className="h-7 w-7 text-emerald-800" aria-hidden="true" />
                                </div>
                                <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                                    <div>
                                        <p className="font-semibold text-slate-950">Jam layanan</p>
                                        <p className="mt-1 leading-6 text-slate-600">{settings?.office_hours || 'Senin - Jumat, 08.00 - 15.00'}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-950">Alamat</p>
                                        <p className="mt-1 leading-6 text-slate-600">{settings?.address}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-950">Telepon</p>
                                        <p className="mt-1 text-slate-600">{settings?.contact_phone}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-950">Email</p>
                                        <p className="mt-1 break-all text-slate-600">{settings?.contact_email}</p>
                                    </div>
                                </div>
                                <Link href="/kontak" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                    Hubungi kantor <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <div className="absolute -bottom-5 -left-5 hidden rounded-xl bg-orange-700 p-4 text-white shadow-lg sm:block">
                                <UsersRound className="h-6 w-6" aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-y border-emerald-950/10 bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 md:grid-cols-4 md:px-6">
                        {stats.map((stat) => (
                            <div key={stat.label} className="border-b border-emerald-950/10 px-3 py-5 even:border-l md:border-b-0 md:border-l md:px-5 md:py-7">
                                <p className="text-2xl font-bold tracking-tight text-emerald-950 md:text-3xl">{stat.value}</p>
                                <p className="mt-1 text-sm font-semibold text-slate-700">{stat.label}</p>
                                <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Layanan warga</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Mulai dari kebutuhan Anda.</h2>
                        </div>
                        <Link href="/layanan" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                            Semua layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {services.map((service, index) => (
                            <article key={service.id} className="rounded-xl border border-emerald-950/10 bg-white p-5 shadow-sm md:p-6">
                                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-100 text-emerald-900">
                                    <FileText className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-800">Layanan 0{index + 1}</p>
                                <h3 className="mt-2 text-lg font-semibold">{service.title}</h3>
                                <p className="mt-2 text-xs font-medium text-slate-500">{service.subtitle}</p>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{service.excerpt}</p>
                                <Link href={`/layanan/${service.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Baca persyaratan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="border-y border-emerald-950/10 bg-white">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[0.72fr_1.28fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Kabar dan agenda</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Informasi terbaru desa.</h2>
                            <p className="mt-4 text-sm leading-6 text-slate-600">Periksa tanggal, narahubung, dan sumber sebelum mengumumkan informasi kepada masyarakat.</p>
                            <Link href="/pengumuman" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                Semua pengumuman <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                                    <h3 className="mt-2 text-lg font-semibold leading-snug">
                                        <Link href={`/pengumuman/${announcement.slug}`} className="hover:text-emerald-800">{announcement.title}</Link>
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{announcement.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Pemerintahan</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Struktur yang mudah dikenali.</h2>
                            <p className="mt-4 text-sm leading-6 text-slate-600">Kenali fungsi perangkat desa dan jalur layanan yang tersedia.</p>
                            <Link href="/pemerintahan" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                Lihat pemerintahan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {team.map((member) => (
                                <article key={member.id} className="rounded-xl border border-emerald-950/10 bg-white p-5">
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-100 text-emerald-900">
                                        <UsersRound className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">{member.subtitle}</p>
                                    <h3 className="mt-2 text-lg font-semibold">{member.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{member.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-y border-emerald-950/10 bg-[#eef4eb]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <div className="flex flex-wrap items-end justify-between gap-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Galeri desa</p>
                                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Kegiatan, fasilitas, dan potensi.</h2>
                            </div>
                            <Link href="/galeri" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                Semua galeri <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {gallery.map((item, index) => (
                                <article key={item.id} className="overflow-hidden rounded-xl border border-emerald-950/10 bg-white">
                                    <div className={`grid aspect-[16/10] place-items-center ${index % 2 === 0 ? 'bg-gradient-to-br from-emerald-900 to-emerald-600' : 'bg-gradient-to-br from-orange-800 to-amber-500'}`}>
                                        <MapPinned className="h-10 w-10 text-white/80" aria-hidden="true" />
                                    </div>
                                    <div className="p-5">
                                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">{item.subtitle}</p>
                                        <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 md:grid-cols-3">
                        {publicLinks.map(({ title, description, href, icon: Icon }) => (
                            <Link key={href} href={href} className="group rounded-xl border border-emerald-950/10 bg-white p-5 hover:border-emerald-700 md:p-6">
                                <Icon className="h-6 w-6 text-emerald-800" aria-hidden="true" />
                                <h3 className="mt-5 text-lg font-semibold group-hover:text-emerald-800">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                                <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800">
                                    Buka informasi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 pb-14 md:px-6 md:pb-20">
                    <div className="flex flex-col gap-6 rounded-2xl bg-emerald-950 p-7 text-white md:flex-row md:items-center md:justify-between md:p-10">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Butuh bantuan?</p>
                            <h2 className="mt-3 text-2xl font-semibold md:text-3xl">Hubungi kantor desa melalui kanal resmi.</h2>
                            <p className="mt-3 text-sm leading-6 text-emerald-100/75">Gunakan formulir untuk pertanyaan, aspirasi, atau informasi layanan.</p>
                        </div>
                        <Link href="/kontak" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-orange-600 px-5 font-semibold text-white hover:bg-orange-500">
                            <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Hubungi kami
                        </Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
