import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Clock3, Flame, Newspaper, Tags } from 'lucide-react';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

function CategoryLink({ category }) {
    return (
        <Link href={`/rubrik/${category.slug}`} className="text-xs font-bold uppercase tracking-[0.12em] text-red-800 hover:text-red-950">
            {category.name}
        </Link>
    );
}

export default function Home({ settings, leadStory, latestStories, popularStories, categories, tags, stats }) {
    return (
        <Layout settings={settings}>
            <Head title={settings?.website_name || 'Kabar Rantau'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main>
                <div className="border-b border-slate-200 bg-slate-950 text-white">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs md:px-6">
                        <p className="font-semibold tracking-wide">KABAR RANTAU <span className="ml-2 font-normal text-slate-300">Portal berita fiktif untuk contoh website</span></p>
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
                        <Link href="/berita" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-800">
                            Semua berita <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>

                    {leadStory ? (
                        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
                            <article>
                                <Link href={`/berita/${leadStory.slug}`} className="block">
                                    <div className="relative grid min-h-64 overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-amber-700 p-6 text-white sm:min-h-80 sm:p-10">
                                        <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/15" aria-hidden="true" />
                                        <div className="absolute -bottom-36 left-1/4 h-72 w-72 rounded-full border border-white/15" aria-hidden="true" />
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
                                    <span aria-hidden="true">·</span>
                                    <span>{leadStory.reading_time} menit baca</span>
                                </div>
                            </article>

                            <section aria-labelledby="latest-heading">
                                <h2 id="latest-heading" className="border-b border-slate-200 pb-3 font-serif text-2xl font-semibold">Berita terbaru</h2>
                                <div className="divide-y divide-slate-200">
                                    {latestStories.map((story) => (
                                        <article key={story.id} className="py-4">
                                            {story.category && <CategoryLink category={story.category} />}
                                            <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">
                                                <Link href={`/berita/${story.slug}`} className="hover:text-red-800">{story.title}</Link>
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

                <section className="border-y border-slate-200 bg-slate-50">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 md:px-6">
                        {stats.map((stat) => (
                            <div key={stat.label} className="border-l border-slate-200 px-4">
                                <p className="text-2xl font-bold text-slate-950">{stat.value}</p>
                                <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
                        <div>
                            <div className="flex items-center gap-2 border-b-2 border-slate-950 pb-3">
                                <Flame className="h-5 w-5 text-red-800" aria-hidden="true" />
                                <h2 className="text-sm font-bold uppercase tracking-[0.16em]">Pilihan redaksi</h2>
                            </div>
                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                {popularStories.map((story) => (
                                    <article key={story.id} className="border-t border-slate-200 py-5">
                                        {story.category && <CategoryLink category={story.category} />}
                                        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug">
                                            <Link href={`/berita/${story.slug}`} className="hover:text-red-800">{story.title}</Link>
                                        </h3>
                                        <p className="mt-3 text-sm leading-6 text-slate-600">{story.excerpt}</p>
                                        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                                            <time dateTime={story.published_at}>{formatDate(story.published_at)}</time>
                                            <span aria-hidden="true">·</span>
                                            <span>{story.reading_time} menit</span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <aside>
                            <div className="rounded-xl border border-slate-200 bg-white p-5">
                                <div className="flex items-center gap-2">
                                    <Tags className="h-5 w-5 text-red-800" aria-hidden="true" />
                                    <h2 className="font-serif text-xl font-semibold">Topik populer</h2>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {tags.map((tag) => (
                                        <Link key={tag.id} href={`/berita?tag=${encodeURIComponent(tag.slug)}`} className="rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-red-800 hover:text-red-800">
                                            {tag.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-5 rounded-xl bg-red-950 p-6 text-white">
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Tentang redaksi</p>
                                <h2 className="mt-3 font-serif text-2xl font-semibold">Cerita lokal, ditulis dengan konteks.</h2>
                                <p className="mt-3 text-sm leading-6 text-red-100/75">Pelajari prinsip editorial dan cara redaksi menyusun berita.</p>
                                <Link href="/tentang-redaksi" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-amber-200 hover:text-white">
                                    Pelajari redaksi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
