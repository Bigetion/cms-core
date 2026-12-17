import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Zap } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function ServiceDetail({ settings, item }) {
    return (
        <Layout settings={settings}>
            <Head title={`${item.title} | ${settings?.website_name || 'Lentera Energi'}`}>
                <meta name="description" content={item.excerpt} />
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <Link href="/layanan" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua layanan
                </Link>
                <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
                    <article>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{item.subtitle}</p>
                        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">{item.title}</h1>
                        <p className="mt-5 text-lg leading-8 text-slate-600">{item.excerpt}</p>
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
                            <RichTextContent content={item.body} className="rich-text-content text-base leading-8 text-slate-700" />
                        </div>
                    </article>
                    <aside className="rounded-2xl bg-blue-950 p-6 text-white">
                        <Zap className="h-7 w-7 text-emerald-300" aria-hidden="true" />
                        <h2 className="mt-5 text-xl font-semibold">Mulai dengan asesmen</h2>
                        <p className="mt-3 text-sm leading-6 text-blue-100/75">Sampaikan konteks organisasi dan kebutuhan utama untuk menentukan langkah berikutnya.</p>
                        {item.action_url && (
                            <Link href={item.action_url} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-600 px-5 font-semibold hover:bg-emerald-500">
                                {item.action_label || 'Hubungi tim'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        )}
                    </aside>
                </div>
            </main>
        </Layout>
    );
}
