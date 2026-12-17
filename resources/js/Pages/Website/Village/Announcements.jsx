import { Head, Link, router } from '@inertiajs/react';
import { ArrowRight, CalendarDays, Search } from 'lucide-react';
import { useState } from 'react';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Announcements({ settings, items, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    function submit(event) {
        event.preventDefault();
        router.get('/pengumuman', { search: search || undefined }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Pengumuman Desa Wana Asri">
                <meta name="description" content="Pengumuman, agenda, dan informasi penting Desa Wana Asri." />
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Pengumuman</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">Agenda dan informasi terbaru desa.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Periksa tanggal, lokasi, dan narahubung sebelum mengikuti kegiatan.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
                    <form onSubmit={submit} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                        <label htmlFor="announcement-search" className="sr-only">Cari pengumuman</label>
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                            <input id="announcement-search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-md border border-slate-300 pl-10 pr-3 text-sm focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100" placeholder="Cari pengumuman..." />
                        </div>
                        <button type="submit" className="min-h-11 rounded-md bg-emerald-950 px-5 text-sm font-semibold text-white hover:bg-emerald-900">Cari pengumuman</button>
                    </form>
                    <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                        {items.data.map((item) => (
                            <article key={item.id} className="py-6">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-800">
                                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                                    <time dateTime={item.event_at || item.published_at}>{formatDate(item.event_at || item.published_at)}</time>
                                    {item.subtitle && <span className="rounded-full bg-emerald-50 px-2.5 py-1">{item.subtitle}</span>}
                                </div>
                                <h2 className="mt-3 text-2xl font-semibold">
                                    <Link href={`/pengumuman/${item.slug}`} className="hover:text-emerald-800">{item.title}</Link>
                                </h2>
                                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{item.excerpt}</p>
                                <Link href={`/pengumuman/${item.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Detail pengumuman <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                    {items.data.length === 0 && (
                        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Tidak ada pengumuman yang cocok.</div>
                    )}
                    {items.links.length > 3 && (
                        <nav aria-label="Halaman pengumuman" className="mt-8 flex flex-wrap justify-center gap-2">
                            {items.links.map((link, index) => (
                                link.url
                                    ? <Link key={`${link.label}-${index}`} href={link.url} preserveScroll className={`grid min-h-10 min-w-10 place-items-center rounded border px-3 text-sm ${link.active ? 'border-emerald-900 bg-emerald-900 text-white' : 'border-slate-300 text-slate-700 hover:border-emerald-800'}`}>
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
