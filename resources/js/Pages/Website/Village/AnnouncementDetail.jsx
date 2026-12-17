import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function AnnouncementDetail({ settings, item }) {
    return (
        <Layout settings={settings}>
            <Head title={`${item.title} | ${settings?.website_name || 'Desa Wana Asri'}`}>
                <meta name="description" content={item.excerpt} />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/pengumuman" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua pengumuman
                </Link>
                <article className="mx-auto mt-8 max-w-3xl">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">{item.subtitle}</p>
                    <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">{item.title}</h1>
                    <p className="mt-5 text-lg leading-8 text-slate-600">{item.excerpt}</p>
                    <div className="mt-5 flex items-center gap-2 border-y border-slate-200 py-3 text-sm text-slate-500">
                        <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        <time dateTime={item.event_at || item.published_at}>{formatDate(item.event_at || item.published_at)}</time>
                    </div>
                    <div className="mt-8 rounded-2xl border border-emerald-950/10 bg-white p-6 md:p-8">
                        <RichTextContent content={item.body} className="rich-text-content text-base leading-8 text-slate-700" />
                    </div>
                </article>
            </main>
        </Layout>
    );
}
