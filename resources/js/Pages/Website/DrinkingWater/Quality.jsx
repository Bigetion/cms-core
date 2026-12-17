import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, FlaskConical, ShieldCheck } from 'lucide-react';
import Layout from './Layout';

export default function Quality({ drinkingWater, settings }) {
    return (
        <Layout settings={settings}>
            <Head title="Kualitas Tirta Lembah">
                <meta name="description" content="Contoh informasi proses, pemeriksaan, dan standar kualitas Tirta Lembah." />
            </Head>
            <main>
                <section className="bg-[#eff7ff]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
                            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Kualitas
                        </p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">Kualitas dijelaskan melalui proses yang dapat ditelusuri.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Contoh halaman ini memperlihatkan cara menyampaikan tahapan proses, pemeriksaan, dan dokumentasi tanpa mengada-adakan klaim resmi.</p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {drinkingWater.process.map((step, index) => (
                            <article key={step.title} className="rounded-2xl border border-blue-100 bg-white p-6">
                                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-800">
                                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <p className="mt-5 text-xs font-bold text-blue-700">TAHAP 0{index + 1}</p>
                                <h2 className="mt-2 text-lg font-bold">{step.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                        <div className="rounded-3xl bg-blue-950 p-7 text-white md:p-9">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-300">Catatan penting</p>
                            <h2 className="mt-3 text-2xl font-bold">Klaim kualitas harus didukung bukti.</h2>
                            <p className="mt-4 text-sm leading-7 text-blue-100/80">Gunakan sertifikat, hasil pengujian, tanggal pemeriksaan, dan sumber resmi sebelum memublikasikan informasi kualitas nyata.</p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {drinkingWater.quality.map((item) => (
                                <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                                    <CheckCircle2 className="h-6 w-6 text-blue-800" aria-hidden="true" />
                                    <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>

                    <Link href="/produk" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-800 px-6 text-sm font-bold text-white hover:bg-blue-900">
                        Lihat pilihan kemasan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </section>
            </main>
        </Layout>
    );
}
