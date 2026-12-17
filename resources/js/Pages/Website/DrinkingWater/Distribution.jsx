import { Head, Link } from '@inertiajs/react';
import { ArrowRight, MapPinned, PackageCheck, Truck } from 'lucide-react';
import Layout from './Layout';

export default function Distribution({ drinkingWater, settings }) {
    return (
        <Layout settings={settings}>
            <Head title="Distribusi Tirta Lembah">
                <meta name="description" content="Contoh kanal distribusi dan pengiriman Tirta Lembah." />
            </Head>
            <main>
                <section className="bg-[#eff7ff]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
                            <Truck className="h-4 w-4" aria-hidden="true" /> Distribusi
                        </p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">Dari pengemasan menuju kebutuhan pelanggan.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Contoh halaman ini memperlihatkan kanal distribusi rumah tangga, acara, dan mitra.</p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 md:grid-cols-3">
                        {drinkingWater.distribution.map((item, index) => (
                            <article key={item.title} className="rounded-2xl border border-blue-100 bg-white p-6">
                                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-800">
                                    {index === 0 ? <PackageCheck className="h-5 w-5" aria-hidden="true" /> : <MapPinned className="h-5 w-5" aria-hidden="true" />}
                                </span>
                                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 rounded-3xl bg-blue-950 p-7 text-white md:flex md:items-center md:justify-between md:p-10">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-300">Perlu koordinasi?</p>
                            <h2 className="mt-3 text-2xl font-bold">Konfirmasi wilayah, jadwal, dan jumlah pesanan.</h2>
                            <p className="mt-3 text-sm leading-6 text-blue-100/80">Gunakan formulir untuk meminta informasi distribusi atau pengiriman.</p>
                        </div>
                        <Link href="/kontak-kami" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-orange-400 px-6 text-sm font-bold text-blue-950 hover:bg-orange-300 md:mt-0">
                            Hubungi kami <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
