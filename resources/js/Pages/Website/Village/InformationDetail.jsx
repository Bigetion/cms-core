import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function InformationDetail({ page, settings }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/data-publik" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua informasi publik
                </Link>
                <article className="mx-auto mt-8 max-w-3xl">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">Informasi publik</p>
                    <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">{page.title}</h1>
                    <p className="mt-5 text-lg leading-8 text-slate-600">{page.excerpt}</p>
                    <div className="mt-8 rounded-2xl border border-emerald-950/10 bg-white p-6 md:p-8">
                        <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-slate-700" />
                    </div>
                </article>
            </main>
        </Layout>
    );
}
