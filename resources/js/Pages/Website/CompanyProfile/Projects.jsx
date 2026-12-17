import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, Leaf, Search } from 'lucide-react';
import { useState } from 'react';
import Layout from './Layout';

export default function Projects({ settings, items, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    function submit(event) {
        event.preventDefault();
        router.get('/proyek', { search: search || undefined }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Proyek Lentera Energi">
                <meta name="description" content="Studi kasus proyek energi dan keberlanjutan Lentera Energi." />
            </Head>
            <main>
                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Proyek</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">Studi kasus yang menjelaskan pendekatan.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Setiap proyek contoh menunjukkan konteks, kebutuhan, dan langkah yang dijalankan.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
                    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                        <label htmlFor="project-search" className="sr-only">Cari proyek</label>
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                            <input id="project-search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-md border border-slate-300 pl-10 pr-3 text-sm focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100" placeholder="Cari proyek..." />
                        </div>
                        <button type="submit" className="min-h-11 rounded-md bg-blue-950 px-5 text-sm font-semibold text-white hover:bg-blue-900">Cari proyek</button>
                    </form>
                    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {items.data.map((item, index) => (
                            <article key={item.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                                <div className={`grid aspect-[16/10] place-items-center ${index % 2 === 0 ? 'bg-gradient-to-br from-blue-950 to-emerald-700' : 'bg-gradient-to-br from-slate-800 to-blue-800'}`}>
                                    <Leaf className="h-10 w-10 text-white/80" aria-hidden="true" />
                                </div>
                                <div className="p-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">{item.subtitle}</p>
                                    <h2 className="mt-3 text-xl font-semibold">{item.title}</h2>
                                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.excerpt}</p>
                                    <Link href={`/proyek/${item.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                        Lihat studi kasus <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                    {items.data.length === 0 && (
                        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Tidak ada proyek yang cocok.</div>
                    )}
                    {items.links.length > 3 && (
                        <nav aria-label="Halaman proyek" className="mt-8 flex flex-wrap justify-center gap-2">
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
