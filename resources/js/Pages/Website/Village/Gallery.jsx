import { Head } from '@inertiajs/react';
import { MapPinned } from 'lucide-react';
import Layout from './Layout';

export default function Gallery({ settings, items }) {
    return (
        <Layout settings={settings}>
            <Head title="Galeri Desa Wana Asri">
                <meta name="description" content="Dokumentasi kegiatan, fasilitas, dan potensi Desa Wana Asri." />
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Galeri desa</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">Kegiatan, fasilitas, dan potensi desa.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Gunakan dokumentasi asli dan izin yang sesuai untuk mengganti contoh visual pada sample ini.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item, index) => (
                            <article key={item.id} className="overflow-hidden rounded-xl border border-emerald-950/10 bg-white">
                                <div className={`grid aspect-[16/10] place-items-center ${index % 2 === 0 ? 'bg-gradient-to-br from-emerald-900 to-emerald-600' : 'bg-gradient-to-br from-orange-800 to-amber-500'}`}>
                                    <MapPinned className="h-10 w-10 text-white/80" aria-hidden="true" />
                                </div>
                                <div className="p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">{item.subtitle}</p>
                                    <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </Layout>
    );
}
