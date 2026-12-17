import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Show({ settings, story }) {
    const description = story.excerpt || settings?.website_description;

    return (
        <WebsiteLayout settings={settings}>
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
                        <div className="mt-5 flex items-center gap-2 border-y border-slate-200 py-3 text-sm text-slate-500">
                            <CalendarDays className="h-4 w-4" aria-hidden="true" />
                            <time dateTime={story.published_at}>{formatDate(story.published_at)}</time>
                            <span aria-hidden="true">·</span><span>Konten contoh fiktif</span>
                        </div>
                        <div className="mt-8 rounded-xl bg-gradient-to-br from-red-950 via-red-800 to-amber-700 p-8 text-white md:p-12">
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber-200">Kabar Rantau</p>
                            <p className="mt-3 font-serif text-2xl leading-snug">Cerita lokal, ditulis dengan konteks.</p>
                        </div>
                        <RichTextContent content={story.content} className="rich-text-content mt-8 text-base leading-8 text-slate-700 md:text-lg" />
                    </article>
                </div>
            </main>
        </WebsiteLayout>
    );
}
