import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Leaf,
    Star,
    Sun,
    UsersRound,
    Zap,
} from 'lucide-react';
import Layout from './Layout';

const proofPoints = [
    { value: '01', label: 'Asesmen kebutuhan' },
    { value: '02', label: 'Rancangan sesuai lokasi' },
    { value: '03', label: 'Implementasi dan evaluasi' },
];

export default function Home({ settings, services, projects, team, testimonials, stats }) {
    return (
        <Layout settings={settings}>
            <Head title={settings?.website_name || 'Lentera Energi Nusantara'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main>
                <section className="relative overflow-hidden bg-[#102c52] text-white">
                    <div className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full border border-white/10" aria-hidden="true" />
                    <div className="absolute -right-12 top-16 h-72 w-72 rounded-full border border-emerald-300/20" aria-hidden="true" />
                    <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">Solusi energi untuk organisasi</p>
                            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                                Buka jalan menuju energi yang lebih cerdas.
                            </h1>
                            <p className="mt-6 max-w-2xl text-base leading-7 text-blue-100 md:text-lg md:leading-8">
                                Kami membantu organisasi memahami kebutuhan energinya, merancang langkah yang tepat, dan menjalankannya dengan pendekatan yang terukur.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="/kontak" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-400 px-5 font-semibold text-slate-950 hover:bg-emerald-300">
                                    Diskusikan kebutuhan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/30 px-5 font-semibold text-white hover:bg-white/10">
                                    Jelajahi layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <p className="mt-7 text-xs text-blue-200">Contoh company profile fiktif untuk demonstrasi CoreCMS.</p>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-300/10 blur-2xl" aria-hidden="true" />
                            <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm md:p-7">
                                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">Peta peluang</p>
                                        <p className="mt-1 text-sm font-medium">Dari analisis menuju aksi</p>
                                    </div>
                                    <Sun className="h-7 w-7 text-emerald-300" strokeWidth={1.6} aria-hidden="true" />
                                </div>
                                <div className="mt-6 grid grid-cols-6 gap-2" aria-hidden="true">
                                    {Array.from({ length: 24 }, (_, index) => (
                                        <span key={index} className={`aspect-square rounded-sm border border-white/15 ${[2, 3, 8, 9, 14, 15, 20, 21].includes(index) ? 'bg-emerald-300/80' : 'bg-white/10'}`} />
                                    ))}
                                </div>
                                <div className="mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-slate-900">
                                    <div className="flex items-center gap-3">
                                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-100 text-emerald-800">
                                            <Zap className="h-5 w-5" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="text-xs text-slate-500">Pendekatan</p>
                                            <p className="text-sm font-bold">Terukur, bertahap, relevan</p>
                                        </div>
                                    </div>
                                    <ArrowRight className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-b border-slate-200 bg-slate-50">
                    <div className="mx-auto grid max-w-7xl gap-4 px-4 py-7 md:grid-cols-3 md:px-6">
                        {proofPoints.map((point) => (
                            <div key={point.value} className="flex items-center gap-4">
                                <span className="font-mono text-sm font-bold text-emerald-700">{point.value}</span>
                                <span className="text-sm font-medium text-slate-700">{point.label}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Layanan</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Solusi yang berangkat dari kebutuhan Anda.</h2>
                        </div>
                        <p className="max-w-2xl text-base leading-7 text-slate-600">Setiap organisasi memiliki tantangan berbeda. Kami menyusun layanan yang jelas dari asesmen awal hingga pendampingan operasi.</p>
                    </div>
                    <div className="mt-10 grid gap-4 md:grid-cols-3">
                        {services.map((service, index) => (
                            <article key={service.id} className="group flex min-h-72 flex-col border-t-2 border-slate-200 py-5 transition-colors hover:border-emerald-600">
                                <span className="font-mono text-sm text-emerald-700">0{index + 1}</span>
                                <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                                <p className="mt-2 text-sm font-medium text-slate-500">{service.subtitle}</p>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{service.excerpt}</p>
                                <Link href={`/layanan/${service.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Detail layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                    <Link href="/layanan" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                        Semua layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </section>

                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Proyek pilihan</p>
                                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Rencana yang bisa dijalankan.</h2>
                            </div>
                            <Link href="/proyek" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                Semua proyek <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-9 grid gap-4 md:grid-cols-3">
                            {projects.map((project, index) => (
                                <article key={project.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                                    <div className={`grid aspect-[16/10] place-items-center ${index % 2 === 0 ? 'bg-gradient-to-br from-blue-950 to-emerald-700' : 'bg-gradient-to-br from-slate-800 to-blue-800'}`}>
                                        <Leaf className="h-10 w-10 text-white/80" aria-hidden="true" />
                                    </div>
                                    <div className="p-6">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{project.subtitle}</p>
                                        <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
                                        <p className="mt-3 text-sm leading-6 text-slate-600">{project.excerpt}</p>
                                        <Link href={`/proyek/${project.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                            Lihat studi kasus <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Tim</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Keahlian yang bekerja bersama.</h2>
                            <p className="mt-4 text-sm leading-6 text-slate-600">Tim lintas teknik, proyek, hubungan klien, dan operasi.</p>
                            <Link href="/tim" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950">
                                Kenali tim <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {team.map((member) => (
                                <article key={member.id} className="rounded-xl border border-slate-200 bg-white p-5">
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-50 text-blue-900">
                                        <UsersRound className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{member.subtitle}</p>
                                    <h3 className="mt-2 text-lg font-semibold">{member.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{member.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-blue-950 text-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <div className="flex flex-wrap items-end justify-between gap-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Testimoni</p>
                                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Percakapan yang membangun kejelasan.</h2>
                            </div>
                            <Link href="/testimoni" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-200 hover:text-white">
                                Semua testimoni <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-9 grid gap-4 md:grid-cols-3">
                            {testimonials.map((testimonial) => (
                                <article key={testimonial.id} className="rounded-xl border border-white/15 bg-white/[0.06] p-6">
                                    <div className="flex gap-1 text-amber-300" aria-label={`${testimonial.rating} dari 5 bintang`}>
                                        {Array.from({ length: testimonial.rating || 5 }, (_, index) => (
                                            <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                                        ))}
                                    </div>
                                    <p className="mt-5 text-sm leading-7 text-blue-100">{testimonial.excerpt}</p>
                                    <p className="mt-5 font-semibold">{testimonial.title}</p>
                                    <p className="mt-1 text-xs text-blue-200">{testimonial.subtitle}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-6 rounded-2xl bg-emerald-50 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Langkah berikutnya</p>
                            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Mari mulai dari percakapan yang tepat.</h2>
                            <p className="mt-3 text-sm leading-6 text-slate-600">Sampaikan konteks dan prioritas organisasi Anda. Kami akan membantu menentukan langkah awal.</p>
                        </div>
                        <Link href="/kontak" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-blue-950 px-5 font-semibold text-white hover:bg-blue-900">
                            Hubungi tim <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </section>

                <section className="border-t border-slate-200">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4 md:px-6">
                        {stats.map((stat) => (
                            <div key={stat.label} className="border-l border-slate-200 px-4">
                                <p className="text-2xl font-bold text-blue-950">{stat.value}</p>
                                <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </Layout>
    );
}
