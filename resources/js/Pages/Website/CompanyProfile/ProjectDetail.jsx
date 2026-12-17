import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Leaf } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function ProjectDetail({ settings, item }) {
    return (
        <Layout settings={settings}>
            <Head title={`${item.title} | ${settings?.website_name || 'Lentera Energi'}`}>
                <meta name="description" content={item.excerpt} />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/proyek" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua proyek
                </Link>
                <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
                    <article>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{item.subtitle}</p>
                        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">{item.title}</h1>
                        <p className="mt-5 text-lg leading-8 text-slate-600">{item.excerpt}</p>
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
                            <RichTextContent content={item.body} className="rich-text-content text-base leading-8 text-slate-700" />
                        </div>
                    </article>
                    <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                        <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-blue-950 to-emerald-700">
                            <Leaf className="h-12 w-12 text-white/80" aria-hidden="true" />
                        </div>
                        <div className="p-6">
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Studi kasus ilustratif</p>
                            <p className="mt-3 text-sm leading-6 text-slate-600">Gunakan data, gambar, dan hasil nyata sebelum memublikasikan proyek ini.</p>
                            {item.action_url && (
                                <Link href={item.action_url} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-md bg-blue-950 px-5 font-semibold text-white hover:bg-blue-900">
                                    {item.action_label || 'Diskusikan proyek'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>
            </main>
        </Layout>
    );
}
