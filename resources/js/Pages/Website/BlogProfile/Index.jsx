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
        router.get('/blog', {
            search: search || undefined,
            category: category || undefined,
            tag: tag || undefined,
            sort,
        }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Tulisan | Jurnal Senja">
                <meta name="description" content="Arsip tulisan Jurnal Senja berdasarkan kategori dan topik." />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#514c45] hover:text-[#a34332]">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Beranda
                </Link>
                <div className="mt-7 border-b border-[#d9d4ca] pb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a34332]">Arsip tulisan</p>
                    <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">Tulisan untuk dibaca pelan-pelan.</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#625e57]">Gunakan pencarian dan filter untuk menjelajahi catatan berdasarkan kategori, topik, atau urutan.</p>
                </div>

                <form onSubmit={submit} className="mt-6 grid gap-3 rounded-xl border border-[#d9d4ca] bg-white p-4 md:grid-cols-[minmax(220px,1fr)_180px_180px_150px_auto] md:items-end">
                    <div>
                        <label htmlFor="blog-search" className="text-xs font-semibold text-[#625e57]">Cari tulisan</label>
                        <div className="relative mt-1.5">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8378]" aria-hidden="true" />
                            <input id="blog-search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 w-full rounded-md border border-[#c7bfb1] pl-10 pr-3 text-sm focus:border-[#a34332] focus:outline-none focus:ring-2 focus:ring-[#f1ded8]" placeholder="Judul atau kata kunci" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="blog-category" className="text-xs font-semibold text-[#625e57]">Kategori</label>
                        <select id="blog-category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-[#c7bfb1] px-3 text-sm focus:border-[#a34332] focus:outline-none focus:ring-2 focus:ring-[#f1ded8]">
                            <option value="">Semua kategori</option>
                            {categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="blog-tag" className="text-xs font-semibold text-[#625e57]">Topik</label>
                        <select id="blog-tag" value={tag} onChange={(event) => setTag(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-[#c7bfb1] px-3 text-sm focus:border-[#a34332] focus:outline-none focus:ring-2 focus:ring-[#f1ded8]">
                            <option value="">Semua topik</option>
                            {tags.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="blog-sort" className="text-xs font-semibold text-[#625e57]">Urutan</label>
                        <select id="blog-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1.5 min-h-11 w-full rounded-md border border-[#c7bfb1] px-3 text-sm focus:border-[#a34332] focus:outline-none focus:ring-2 focus:ring-[#f1ded8]">
                            <option value="latest">Terbaru</option>
                            <option value="oldest">Terlama</option>
                            <option value="popular">Pilihan</option>
                        </select>
                    </div>
                    <button type="submit" className="min-h-11 rounded-md bg-[#292929] px-5 text-sm font-semibold text-white hover:bg-[#3f3f3f]">Terapkan</button>
                </form>

                <div className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
                    {stories.data.map((story, index) => (
                        <article key={story.id} className="border-t border-[#d9d4ca] py-6">
                            <p className="font-mono text-xs text-[#8a8378]">{String(index + 1).padStart(2, '0')}</p>
                            {story.category && <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#a34332]">{story.category.name}</p>}
                            <h2 className="mt-2 font-serif text-2xl font-medium leading-snug">
                                <Link href={`/blog/${story.slug}`} className="hover:text-[#a34332]">{story.title}</Link>
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-[#625e57]">{story.excerpt}</p>
                            <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[#8a8378]">
                                <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{formatDate(story.published_at)}</span>
                                <Link href={`/blog/${story.slug}`} className="inline-flex min-h-10 items-center gap-1 font-semibold text-[#a34332] hover:text-[#7e2e22]">Baca <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                            </div>
                        </article>
                    ))}
                </div>

                {stories.data.length === 0 && (
                    <div className="mt-8 rounded-xl border border-dashed border-[#c7bfb1] p-10 text-center text-[#625e57]">Tidak ada tulisan yang cocok dengan filter.</div>
                )}

                {stories.links.length > 3 && (
                    <nav aria-label="Halaman tulisan" className="mt-8 flex flex-wrap justify-center gap-2">
                        {stories.links.map((link, index) => (
                            link.url
                                ? <Link key={`${link.label}-${index}`} href={link.url} preserveScroll className={`grid min-h-10 min-w-10 place-items-center rounded border px-3 text-sm ${link.active ? 'border-[#292929] bg-[#292929] text-white' : 'border-[#c7bfb1] text-[#514c45] hover:border-[#a34332]'}`}>
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </Link>
                                : <span key={`${link.label}-${index}`} aria-disabled="true" className="grid min-h-10 min-w-10 place-items-center rounded border border-[#e3ded5] px-3 text-sm text-[#b8b0a5]">
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </span>
                        ))}
                    </nav>
                )}
            </main>
        </Layout>
    );
}
