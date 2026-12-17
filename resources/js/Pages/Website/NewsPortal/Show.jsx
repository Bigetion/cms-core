import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Show({ settings, story, relatedStories }) {
    const description = story.excerpt || settings?.website_description;

    return (
        <Layout settings={settings}>
            <Head title={`${story.title} | ${settings?.website_name || 'Kabar Rantau'}`}>
                {description && <meta name="description" content={description} />}
                <meta name="robots" content="index,follow" />
                {story.canonical_url && <link rel="canonical" href={story.canonical_url} />}
                <meta property="og:type" content="article" />
                <meta property="og:title" content={story.title} />
                {description && <meta property="og:description" content={description} />}
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <div className="mx-auto max-w-3xl">
                    <Link href="/berita" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-700 hover:text-red-800">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua berita
                    </Link>
                    <article className="mt-8">
                        {story.category && <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-800">{story.category.name}</p>}
                        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{story.title}</h1>
                        <p className="mt-5 text-lg leading-8 text-slate-600">{story.excerpt}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-slate-200 py-3 text-sm text-slate-500">
                            <CalendarDays className="h-4 w-4" aria-hidden="true" />
                            <time dateTime={story.published_at}>{formatDate(story.published_at)}</time>
                            <span aria-hidden="true">·</span>
                            <Clock3 className="h-4 w-4" aria-hidden="true" />
                            <span>{story.reading_time} menit baca</span>
                            <span aria-hidden="true">·</span>
                            <span>Konten contoh fiktif</span>
                        </div>
                        <div className="mt-8 rounded-xl bg-gradient-to-br from-red-950 via-red-800 to-amber-700 p-8 text-white md:p-12">
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber-200">Kabar Rantau</p>
                            <p className="mt-3 font-serif text-2xl leading-snug">Cerita lokal, ditulis dengan konteks.</p>
                        </div>
                        <RichTextContent content={story.content} className="rich-text-content mt-8 text-base leading-8 text-slate-700 md:text-lg" />
                        {story.tags?.length > 0 && (
                            <div className="mt-9 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
                                {story.tags.map((tag) => (
                                    <Link key={tag.slug} href={`/berita?tag=${encodeURIComponent(tag.slug)}`} className="rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-red-800 hover:text-red-800">
                                        {tag.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </article>
                </div>

                {relatedStories.length > 0 && (
                    <section className="mt-14 border-t border-slate-200 pt-10">
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-800">Baca juga</p>
                                <h2 className="mt-2 font-serif text-3xl font-semibold">Cerita terkait</h2>
                            </div>
                            <Link href="/berita" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-red-800 hover:text-red-950">
                                Arsip berita <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-6 grid gap-5 md:grid-cols-3">
                            {relatedStories.map((story) => (
                                <article key={story.id} className="rounded-xl border border-slate-200 bg-white p-5">
                                    {story.category && <p className="text-xs font-bold uppercase tracking-[0.12em] text-red-800">{story.category.name}</p>}
                                    <h3 className="mt-3 font-serif text-xl font-semibold leading-snug">
                                        <Link href={`/berita/${story.slug}`} className="hover:text-red-800">{story.title}</Link>
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-600">{story.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </Layout>
    );
}
