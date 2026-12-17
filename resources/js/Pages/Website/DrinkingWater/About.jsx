import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Factory, MapPin, Waves } from 'lucide-react';
import Layout from './Layout';

export default function About({ drinkingWater, settings }) {
    return (
        <Layout settings={settings}>
            <Head title="Tentang Tirta Lembah">
                <meta name="description" content="Kenali Tirta Lembah, contoh profil bisnis air minum dalam beragam kemasan." />
            </Head>
            <main>
                <section className="overflow-hidden bg-[#eff7ff]">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_.8fr] lg:items-center">
                        <div>
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-800">Tentang Tirta Lembah</p>
                            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">
                                Tirta Lembah, contoh brand air minum untuk kebutuhan sehari-hari.
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                                Tirta Lembah adalah merek fiktif yang menghadirkan pilihan kemasan galon, botol, dan cup. Gunakan struktur ini untuk menampilkan produk dan lokasi bisnis Anda.
                            </p>
                            <Link href="/produk" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-800 px-6 text-sm font-bold text-white transition-colors hover:bg-blue-900">
                                Lihat pilihan produk <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center">
                            <div className="absolute inset-8 rounded-full bg-blue-200/60 blur-2xl" />
                            <div className="relative grid h-64 w-64 place-items-center rounded-full border border-white bg-white/75 shadow-[0_30px_90px_-40px_rgba(16,74,153,0.55)] md:h-80 md:w-80">
                                <Waves aria-hidden="true" className="h-28 w-28 text-blue-700" strokeWidth={1} />
                                <span className="absolute bottom-12 text-xs font-bold uppercase tracking-[0.22em] text-blue-800">Tirta Lembah</span>
                            </div>
                            <span className="absolute left-3 top-14 grid h-14 w-14 place-items-center rounded-2xl bg-orange-400 text-white shadow-lg shadow-orange-200/70">
                                <MapPin aria-hidden="true" className="h-6 w-6" />
                            </span>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                    <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Mengenal merek</p>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Pilihan kemasan untuk berbagai kebutuhan.</h2>
                        </div>
                        <div className="space-y-5 text-base leading-8 text-slate-600">
                            <p>
                                Contoh profil ini menunjukkan cara menjelaskan sumber air, proses pengolahan, dan standar pemeriksaan dalam bahasa yang mudah dipahami.
                            </p>
                            <p>
                                Katalog Tirta Lembah mencakup galon, botol, dan kemasan cup. Semua nama, ukuran, dan informasi produk adalah contoh yang perlu disesuaikan dengan bisnis Anda.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f7fbff] py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 md:px-6">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Lokasi</p>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Lokasi contoh</h2>
                            <p className="mt-4 leading-7 text-slate-600">Gunakan bagian ini untuk menampilkan lokasi sumber, fasilitas, atau kantor yang telah diverifikasi.</p>
                        </div>
                        <div className="mt-8 grid gap-4 md:grid-cols-3">
                            {drinkingWater.locations.map((location, index) => {
                                const Icon = index === 0 ? MapPin : Factory;

                                return (
                                    <article id={location.id} key={location.id} className="scroll-mt-28 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
                                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-800">
                                            <Icon aria-hidden="true" className="h-5 w-5" />
                                        </span>
                                        <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{location.type}</p>
                                        <h3 className="mt-2 text-xl font-bold text-slate-950">{location.name}</h3>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
