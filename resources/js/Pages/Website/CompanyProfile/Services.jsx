import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, Search, Zap } from 'lucide-react';
import { useState } from 'react';
import Layout from './Layout';

export default function Services({ settings, items, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    function submit(event) {
        event.preventDefault();
        router.get('/layanan', { search: search || undefined }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Layanan Lentera Energi">
                <meta name="description" content="Layanan asesmen, rancangan, implementasi, dan pemantauan energi." />
            </Head>
            <main>
                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Layanan</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">Solusi yang disusun dari kebutuhan nyata.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Pilih layanan untuk melihat cakupan, keluaran, dan langkah awal.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
                    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                        <label htmlFor="service-search" className="sr-only">Cari layanan</label>
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                            <input id="service-search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-md border border-slate-300 pl-10 pr-3 text-sm focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100" placeholder="Cari layanan..." />
                        </div>
                        <button type="submit" className="min-h-11 rounded-md bg-blue-950 px-5 text-sm font-semibold text-white hover:bg-blue-900">Cari layanan</button>
                    </form>

                    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {items.data.map((item, index) => (
                            <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-6">
                                <span className="font-mono text-xs text-emerald-700">0{index + 1}</span>
                                <Zap className="mt-5 h-6 w-6 text-emerald-700" aria-hidden="true" />
                                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{item.subtitle}</p>
                                <h2 className="mt-2 text-xl font-semibold">{item.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                                <Link href={`/layanan/${item.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Detail layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                    {items.data.length === 0 && (
                        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Tidak ada layanan yang cocok.</div>
                    )}
                    {items.links.length > 3 && (
                        <nav aria-label="Halaman layanan" className="mt-8 flex flex-wrap justify-center gap-2">
                            {items.links.map((link, index) => (
                                link.url
                                    ? <Link key={`${link.label}-${index}`} href={link.url} preserveScroll className={`grid min-h-10 min-w-10 place-items-center rounded border px-3 text-sm ${link.active ? 'border-blue-950 bg-blue-950 text-white' : 'border-slate-300 text-slate-700 hover:border-blue-950'}`}>
                                        {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                    </Link>
                                    : <span key={`${link.label}-${index}`} className="grid min-h-10 min-w-10 place-items-center rounded border border-slate-200 px-3 text-sm text-slate-400">{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</span>
                            ))}
                        </nav>
                    )}
                </section>
            </main>
        </Layout>
    );
}
