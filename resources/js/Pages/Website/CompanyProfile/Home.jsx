import { Head, Link } from '@inertiajs/react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Leaf, Sun, Zap } from 'lucide-react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

const proofPoints = [
    { value: '01', label: 'Mulai dari asesmen' },
    { value: '02', label: 'Rancangan sesuai lokasi' },
    { value: '03', label: 'Pendampingan implementasi' },
];

const projects = [
    { place: 'Bandung, Jawa Barat', type: 'Fasilitas manufaktur', size: 'Proyek ilustratif' },
    { place: 'Yogyakarta, DIY', type: 'Kawasan pendidikan', size: 'Proyek ilustratif' },
];

export default function Home({ settings, services }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title={settings?.website_name || 'Lentera Energi Nusantara'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main className="bg-white text-slate-950">
                <section className="relative overflow-hidden bg-[#102c52] text-white">
                    <div className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full border border-white/10" />
                    <div className="absolute -right-12 top-16 h-72 w-72 rounded-full border border-emerald-300/20" />
                    <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">Energi yang dirancang untuk masa depan</p>
                            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                                Buka jalan menuju energi yang lebih cerdas.
                            </h1>
                            <p className="mt-6 max-w-2xl text-base leading-7 text-blue-100 md:text-lg md:leading-8">
                                Kami membantu bisnis memahami kebutuhan energinya, merancang langkah yang tepat, dan menjalankannya bersama mitra yang berpengalaman.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="/kontak" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-400 px-5 font-semibold text-slate-950 transition-colors hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                                    Diskusikan kebutuhan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/30 px-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                                    Jelajahi layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <p className="mt-7 text-xs text-blue-200">Contoh company profile - nama, layanan, dan isi situs ini bersifat ilustratif.</p>
                        </div>
                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-300/10 blur-2xl" />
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
                                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-100 text-emerald-800"><Zap className="h-5 w-5" aria-hidden="true" /></span>
                                        <div>
                                            <p className="text-xs text-slate-500">Contoh pendekatan</p>
                                            <p className="text-sm font-bold">Terukur, bertahap, relevan</p>
                                        </div>
                                    </div>
                                    <ArrowDownRight className="h-5 w-5 text-emerald-700" aria-hidden="true" />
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

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
                    <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Apa yang kami kerjakan</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Solusi yang berangkat dari kebutuhan Anda.</h2>
                        </div>
                        <p className="max-w-2xl text-base leading-7 text-slate-600">
                            Setiap organisasi memiliki tantangan yang berbeda. Kami menyusun layanan yang jelas, dari pemetaan awal hingga dukungan pelaksanaan.
                        </p>
                    </div>
                    <div className="mt-10 grid gap-4 md:grid-cols-3">
                        {services.map((service, index) => (
                            <article key={service.id} className="group flex min-h-64 flex-col border-t-2 border-slate-200 py-5 transition-colors hover:border-emerald-600">
                                <span className="font-mono text-sm text-emerald-700">0{index + 1}</span>
                                <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                                {service.subtitle && <p className="mt-2 text-sm font-medium text-slate-500">{service.subtitle}</p>}
                                <p className="mt-3 text-sm leading-6 text-slate-600">{service.excerpt}</p>
                                <Link href={`/layanan/${service.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
                                    Detail layanan <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="proyek" className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
                        <div className="flex flex-wrap items-end justify-between gap-6">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Cara kami bekerja</p>
                                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Rencana yang bisa dijalankan.</h2>
                            </div>
                            <p className="max-w-xl text-sm leading-6 text-slate-600">Contoh proyek di bawah adalah placeholder untuk menunjukkan susunan portofolio yang dapat dikelola dari profil perusahaan.</p>
                        </div>
                        <div className="mt-9 grid gap-4 md:grid-cols-2">
                            {projects.map((project) => (
                                <article key={project.place} className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{project.type}</p>
                                            <h3 className="mt-3 text-xl font-semibold">{project.place}</h3>
                                        </div>
                                        <Leaf className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                                    </div>
                                    <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" /> {project.size}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                    <div className="flex flex-col gap-6 rounded-2xl bg-emerald-50 p-7 md:flex-row md:items-center md:justify-between md:p-10">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Langkah berikutnya</p>
                            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Mari mulai dari percakapan yang tepat.</h2>
                            <p className="mt-3 text-sm leading-6 text-slate-600">Sampaikan konteks dan prioritas organisasi Anda. Tim kami akan membantu menentukan langkah awal.</p>
                        </div>
                        <Link href="/kontak" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-[#173B73] px-5 font-semibold text-white transition-colors hover:bg-[#102c52] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B73]">
                            Hubungi tim <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>
        </WebsiteLayout>
    );
}
