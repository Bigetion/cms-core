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
            <Head title={`${story.title} | ${settings?.website_name || 'Jurnal Senja'}`}>
                {description && <meta name="description" content={description} />}
                <meta name="robots" content="index,follow" />
                {story.canonical_url && <link rel="canonical" href={story.canonical_url} />}
                <meta property="og:type" content="article" />
                <meta property="og:title" content={story.title} />
                {description && <meta property="og:description" content={description} />}
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <div className="mx-auto max-w-3xl">
                    <Link href="/blog" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#514c45] hover:text-[#a34332]">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua tulisan
                    </Link>
                    <article className="mt-8">
                        {story.category && <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a34332]">{story.category.name}</p>}
                        <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">{story.title}</h1>
                        <p className="mt-5 text-lg leading-8 text-[#625e57]">{story.excerpt}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-[#d9d4ca] py-3 text-sm text-[#8a8378]">
                            <CalendarDays className="h-4 w-4" aria-hidden="true" />
                            <time dateTime={story.published_at}>{formatDate(story.published_at)}</time>
                            <span aria-hidden="true">·</span>
                            <Clock3 className="h-4 w-4" aria-hidden="true" />
                            <span>{story.reading_time} menit baca</span>
                        </div>
                        <div className="mt-8 rounded-xl bg-[#a34332] p-8 text-white md:p-12">
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#f6d7cc]">Jurnal Senja</p>
                            <p className="mt-3 font-serif text-2xl leading-snug">Catatan kecil, dibaca dengan pelan.</p>
                        </div>
                        <RichTextContent content={story.content} className="rich-text-content mt-8 text-base leading-8 text-[#514c45] md:text-lg" />
                        {story.tags?.length > 0 && (
                            <div className="mt-9 flex flex-wrap gap-2 border-t border-[#d9d4ca] pt-6">
                                {story.tags.map((tag) => (
                                    <Link key={tag.slug} href={`/blog?tag=${encodeURIComponent(tag.slug)}`} className="rounded-full border border-[#c7bfb1] px-3 py-2 text-xs font-semibold text-[#514c45] hover:border-[#a34332] hover:text-[#a34332]">
                                        {tag.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </article>
                </div>

                {relatedStories.length > 0 && (
                    <section className="mt-14 border-t border-[#d9d4ca] pt-10">
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a34332]">Baca juga</p>
                                <h2 className="mt-2 font-serif text-3xl font-medium">Tulisan terkait</h2>
                            </div>
                            <Link href="/blog" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#a34332] hover:text-[#7e2e22]">
                                Arsip tulisan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-6 grid gap-5 md:grid-cols-3">
                            {relatedStories.map((story) => (
                                <article key={story.id} className="rounded-xl border border-[#d9d4ca] bg-white p-5">
                                    {story.category && <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#a34332]">{story.category.name}</p>}
                                    <h3 className="mt-3 font-serif text-xl font-medium leading-snug">
                                        <Link href={`/blog/${story.slug}`} className="hover:text-[#a34332]">{story.title}</Link>
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-[#625e57]">{story.excerpt}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </Layout>
    );
}
