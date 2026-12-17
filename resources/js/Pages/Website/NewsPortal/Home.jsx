import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Clock3, Newspaper } from 'lucide-react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

function CategoryLink({ category }) {
    return (
        <Link href={`/berita?category=${encodeURIComponent(category.slug)}`} className="text-xs font-bold uppercase tracking-[0.12em] text-red-800 hover:text-red-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
            {category.name}
        </Link>
    );
}

export default function Home({ settings, leadStory, latestStories, categories }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title={settings?.website_name || 'Kabar Rantau'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main className="bg-white text-slate-950">
                <div className="border-b border-slate-200 bg-slate-950 text-white">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs md:px-6">
                        <p className="font-semibold tracking-wide">KABAR RANTAU <span className="ml-2 font-normal text-slate-300">Berita fiktif untuk contoh website</span></p>
                        <p className="text-slate-300">{formatDate(new Date().toISOString())}</p>
                    </div>
                </div>
                <nav aria-label="Rubrik berita" className="border-b border-slate-200">
                    <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-4 md:px-6">
                        {categories.map((category) => <CategoryLink key={category.id} category={category} />)}
                    </div>
                </nav>

                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
                    <div className="mb-5 flex items-center justify-between border-b-2 border-slate-950 pb-3">
                        <div className="flex items-center gap-2">
                            <Newspaper className="h-5 w-5 text-red-800" aria-hidden="true" />
                            <h1 className="text-sm font-bold uppercase tracking-[0.16em]">Sorotan Hari Ini</h1>
                        </div>
                        <Link href="/berita" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
                            Semua berita <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>

                    {leadStory ? (
                        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
                            <article className="group">
                                <Link href={`/berita/${leadStory.slug}`} className="block">
                                    <div className="relative grid min-h-64 overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-amber-700 p-6 text-white sm:min-h-80 sm:p-10">
                                        <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/15" />
                                        <div className="absolute -bottom-36 left-1/4 h-72 w-72 rounded-full border border-white/15" />
                                        <div className="relative mt-auto max-w-3xl">
                                            {leadStory.category && <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">{leadStory.category.name}</p>}
                                            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-5xl">{leadStory.title}</h2>
                                            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85 md:text-base">{leadStory.excerpt}</p>
                                        </div>
                                    </div>
                                </Link>
                                <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <time dateTime={leadStory.published_at}>{formatDate(leadStory.published_at)}</time>
                                    <span aria-hidden="true">·</span><span>Artikel contoh</span>
                                </div>
                            </article>

                            <section aria-labelledby="latest-heading">
                                <h2 id="latest-heading" className="border-b border-slate-200 pb-3 font-serif text-2xl font-semibold">Berita terbaru</h2>
                                <div className="divide-y divide-slate-200">
                                    {latestStories.map((story) => (
                                        <article key={story.id} className="py-4">
                                            {story.category && <CategoryLink category={story.category} />}
                                            <h3 className="mt-2 font-serif text-xl font-semibold leading-snug hover:text-red-800">
                                                <Link href={`/berita/${story.slug}`}>{story.title}</Link>
                                            </h3>
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{story.excerpt}</p>
                                            <time dateTime={story.published_at} className="mt-2 block text-xs text-slate-500">{formatDate(story.published_at)}</time>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        </div>
                    ) : (
                        <div className="rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-600">Belum ada berita terbit. Aktifkan modul posts dan jalankan seeder profil ini.</div>
                    )}
                </section>
            </main>
        </WebsiteLayout>
    );
}
