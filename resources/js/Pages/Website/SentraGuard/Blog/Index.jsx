import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import Layout from '../Layout';
import { Button } from '../../../../Components/UI/button';
import { Input } from '../../../../Components/UI/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../Components/UI/select';
import { BookOpen, CalendarDays, Search, ShieldCheck } from 'lucide-react';

function formatDate(value) {
    if (!value) return '';

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

function ArticleCard({ post }) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-xl hover:shadow-slate-200/60">
            <Link href={`/blog/${post.slug}`} className="block">
                {post.featured_image ? (
                    <img src={post.featured_image.url} alt={post.featured_image.alt} className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                ) : (
                    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-gradient-to-br from-sky-950 via-sky-800 to-emerald-700">
                        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10" />
                        <div className="absolute -bottom-24 -left-8 h-64 w-64 rounded-full border border-white/10" />
                        <ShieldCheck className="relative h-12 w-12 text-white/85" strokeWidth={1.4} aria-hidden="true" />
                    </div>
                )}
            </Link>
            <div className="p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    {post.category && (
                        <Link href={`/blog?category=${encodeURIComponent(post.category.slug)}`} className="rounded-full bg-sky-50 px-3 py-1 text-sky-800 hover:bg-sky-100">
                            {post.category.name}
                        </Link>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {formatDate(post.published_at)}
                    </span>
                </div>
                <h2 className="mt-4 text-xl font-bold leading-snug tracking-tight text-slate-950 group-hover:text-sky-800">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                {post.tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <Link key={tag.slug} href={`/blog?tag=${encodeURIComponent(tag.slug)}`} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-200">
                                {tag.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}

export default function Index({ posts, categories, tags, filters, settings }) {
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');
    const [tag, setTag] = useState(filters.tag || '');

    function submit(event) {
        event.preventDefault();
        router.get('/blog', {
            search: search || undefined,
            category: category || undefined,
            tag: tag || undefined,
        }, { preserveState: true, preserveScroll: true });
    }

    return (
        <Layout settings={settings}>
            <Head title="Artikel dan panduan">
                <meta name="description" content="Panduan praktis seputar CCTV, keamanan, pemasangan, dan perawatan sistem pengawasan." />
            </Head>
            <main>
                <section className="border-b border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-sky-700">Wawasan SentraGuard</p>
                        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">Panduan keamanan yang mudah diterapkan.</h1>
                        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                            Baca panduan memilih perangkat, merencanakan pemasangan, dan merawat sistem CCTV untuk rumah maupun bisnis.
                        </p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
                    <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[minmax(220px,1fr)_200px_180px_auto] md:items-end">
                        <div className="space-y-1.5">
                            <label htmlFor="blog-search" className="text-xs font-semibold text-slate-600">Search articles</label>
                            <Input id="blog-search" className="focus-visible:border-sky-600 focus-visible:ring-sky-100" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Title or topic" />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="blog-category" className="text-xs font-semibold text-slate-600">Category</label>
                            <Select value={category || 'all'} onValueChange={(value) => setCategory(value === 'all' ? '' : value)}>
                                <SelectTrigger id="blog-category" className="focus-visible:border-sky-600 focus-visible:ring-sky-100">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All categories</SelectItem>
                                    {categories.map((item) => <SelectItem key={item.id} value={item.slug}>{item.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="blog-tag" className="text-xs font-semibold text-slate-600">Topic</label>
                            <Select value={tag || 'all'} onValueChange={(value) => setTag(value === 'all' ? '' : value)}>
                                <SelectTrigger id="blog-tag" className="focus-visible:border-sky-600 focus-visible:ring-sky-100">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All topics</SelectItem>
                                    {tags.map((item) => <SelectItem key={item.id} value={item.slug}>{item.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <Button type="submit" className="h-10 bg-sky-700 hover:bg-sky-800">
                            <Search className="h-4 w-4" aria-hidden="true" /> Filter articles
                        </Button>
                    </form>
                </section>

                <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6 md:pb-20">
                    {posts.data.length ? (
                        <>
                            <div className="mb-6 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Artikel pilihan</p>
                                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">Terbaru untuk Anda</h2>
                                </div>
                                <p className="hidden text-sm text-slate-500 sm:block">{posts.total} artikel</p>
                            </div>
                            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                                {posts.data.map((post) => <ArticleCard key={post.id} post={post} />)}
                            </div>
                            {posts.links.length > 3 && (
                                <nav aria-label="Article pages" className="mt-8 flex flex-wrap justify-center gap-2">
                                    {posts.links.map((link, index) => (
                                        <Button key={`${link.label}-${index}`} asChild={Boolean(link.url)} variant={link.active ? 'default' : 'secondary'} size="sm" disabled={!link.url}>
                                            {link.url
                                                ? <Link href={link.url} preserveScroll>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</Link>
                                                : <span>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</span>}
                                        </Button>
                                    ))}
                                </nav>
                            )}
                        </>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <BookOpen className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
                            <h2 className="mt-4 text-xl font-semibold text-slate-900">Belum ada artikel yang cocok</h2>
                            <p className="mt-2 text-sm text-slate-500">Coba kata kunci atau filter yang berbeda.</p>
                            <Button asChild variant="secondary" className="mt-5"><Link href="/blog">Tampilkan semua artikel</Link></Button>
                        </div>
                    )}
                </section>
            </main>
        </Layout>
    );
}
