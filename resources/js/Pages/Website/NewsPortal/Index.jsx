import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Clock3, Search } from 'lucide-react';
import { useState } from 'react';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Index({ settings, stories, categories, tags, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');
    const [tag, setTag] = useState(filters.tag || '');
    const [sort, setSort] = useState(filters.sort || 'latest');

    function submit(event) {
        event.preventDefault();
        router.get('/berita', {
            search: search || undefined,
            category: category || undefined,
            tag: tag || undefined,
            sort,
        }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Berita | Kabar Rantau">
                <meta name="description" content="Arsip berita dan rubrik Kabar Rantau." />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-800">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Beranda
                </Link>
                <div className="mt-7 border-b-2 border-slate-950 pb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-800">Arsip redaksi</p>
                    <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">Berita dan cerita warga.</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Gunakan pencarian dan filter untuk menjelajahi cerita berdasarkan rubrik, topik, atau urutan.</p>
                </div>

                <form onSubmit={submit} className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-[minmax(220px,1fr)_180px_180px_150px_auto] md:items-end">
                    <div>
                        <label htmlFor="news-search" className="text-xs font-semibold text-slate-600">Cari berita</label>
                        <div className="relative mt-1.5">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                            <input id="news-search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-md border border-slate-300 pl-10 pr-3 text-sm focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-100" placeholder="Judul atau kata kunci" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="news-category" className="text-xs font-semibold text-slate-600">Rubrik</label>
                        <select id="news-category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-100">
                            <option value="">Semua rubrik</option>
                            {categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="news-tag" className="text-xs font-semibold text-slate-600">Topik</label>
                        <select id="news-tag" value={tag} onChange={(event) => setTag(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-100">
                            <option value="">Semua topik</option>
                            {tags.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="news-sort" className="text-xs font-semibold text-slate-600">Urutan</label>
                        <select id="news-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 px-3 text-sm focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-100">
                            <option value="latest">Terbaru</option>
                            <option value="oldest">Terlama</option>
                            <option value="popular">Pilihan</option>
                        </select>
                    </div>
                    <button type="submit" className="min-h-11 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800">Terapkan</button>
                </form>

                <div className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
                    {stories.data.map((story, index) => (
                        <article key={story.id} className="border-t border-slate-200 py-6">
                            <p className="font-mono text-xs text-slate-400">{String(index + 1).padStart(2, '0')}</p>
                            {story.category && <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-red-800">{story.category.name}</p>}
                            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug">
                                <Link href={`/berita/${story.slug}`} className="hover:text-red-800">{story.title}</Link>
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-slate-600">{story.excerpt}</p>
                            <div className="mt-5 flex items-center justify-between gap-3 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{formatDate(story.published_at)}</span>
                                <Link href={`/berita/${story.slug}`} className="inline-flex min-h-10 items-center gap-1 font-semibold text-red-800 hover:text-red-950">Baca <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                            </div>
                        </article>
                    ))}
                </div>

                {stories.data.length === 0 && (
                    <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Tidak ada berita yang cocok dengan filter.</div>
                )}

                {stories.links.length > 3 && (
                    <nav aria-label="Halaman berita" className="mt-8 flex flex-wrap justify-center gap-2">
                        {stories.links.map((link, index) => (
                            link.url
                                ? <Link key={`${link.label}-${index}`} href={link.url} preserveScroll className={`grid min-h-10 min-w-10 place-items-center rounded border px-3 text-sm ${link.active ? 'border-red-800 bg-red-800 text-white' : 'border-slate-300 text-slate-700 hover:border-red-800'}`}>
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </Link>
                                : <span key={`${link.label}-${index}`} aria-disabled="true" className="grid min-h-10 min-w-10 place-items-center rounded border border-slate-200 px-3 text-sm text-slate-400">
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </span>
                        ))}
                    </nav>
                )}
            </main>
        </Layout>
    );
}
