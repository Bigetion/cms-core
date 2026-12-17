import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Index({ settings, stories, categories, filters }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title="Berita | Kabar Rantau">
                <meta name="description" content="Rubrik dan berita contoh dari Kabar Rantau." />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-800">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Beranda
                </Link>
                <div className="mt-7 border-b-2 border-slate-950 pb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-800">Arsip redaksi</p>
                    <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">Berita dan cerita warga.</h1>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Konten pada sample ini bersifat fiktif dan dapat diganti melalui modul Posts.</p>
                </div>
                <nav aria-label="Filter kategori" className="flex flex-wrap gap-2 py-5">
                    <Link href="/berita" className={`rounded-full border px-4 py-2 text-sm font-semibold ${!filters.category ? 'border-red-800 bg-red-800 text-white' : 'border-slate-300 text-slate-700 hover:border-red-800 hover:text-red-800'}`}>Semua rubrik</Link>
                    {categories.map((category) => (
                        <Link key={category.id} href={`/berita?category=${encodeURIComponent(category.slug)}`} className={`rounded-full border px-4 py-2 text-sm font-semibold ${filters.category === category.slug ? 'border-red-800 bg-red-800 text-white' : 'border-slate-300 text-slate-700 hover:border-red-800 hover:text-red-800'}`}>
                            {category.name}
                        </Link>
                    ))}
                </nav>
                <div className="grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
                    {stories.data.map((story, index) => (
                        <article key={story.id} className="border-t border-slate-200 py-6">
                            <p className="font-mono text-xs text-slate-400">{String(index + 1).padStart(2, '0')}</p>
                            {story.category && <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-red-800">{story.category.name}</p>}
                            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug hover:text-red-800">
                                <Link href={`/berita/${story.slug}`}>{story.title}</Link>
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-slate-600">{story.excerpt}</p>
                            <div className="mt-5 flex items-center justify-between gap-3 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{formatDate(story.published_at)}</span>
                                <Link href={`/berita/${story.slug}`} className="inline-flex min-h-10 items-center gap-1 font-semibold text-red-800 hover:text-red-950">Baca <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                            </div>
                        </article>
                    ))}
                </div>
                {stories.links.length > 3 && (
                    <nav aria-label="Halaman berita" className="mt-8 flex flex-wrap justify-center gap-2">
                        {stories.links.map((link, index) => (
                            link.url
                                ? <Link key={`${link.label}-${index}`} href={link.url} className={`grid min-h-10 min-w-10 place-items-center rounded border px-3 text-sm ${link.active ? 'border-red-800 bg-red-800 text-white' : 'border-slate-300 text-slate-700 hover:border-red-800'}`}>
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </Link>
                                : <span key={`${link.label}-${index}`} aria-disabled="true" className="grid min-h-10 min-w-10 place-items-center rounded border border-slate-200 px-3 text-sm text-slate-400">
                                    {link.label.replace(/&laquo;|&raquo;/g, '').trim()}
                                </span>
                        ))}
                    </nav>
                )}
            </main>
        </WebsiteLayout>
    );
}
