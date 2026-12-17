import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Newspaper } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function About({ page, settings }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main>
                <section className="bg-slate-950 text-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                            <Newspaper className="h-4 w-4" aria-hidden="true" /> Tentang redaksi
                        </p>
                        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{page.title}</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{page.excerpt}</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-800">Prinsip editorial</p>
                            <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-700">
                                <li>Periksa sumber dan konteks sebelum memublikasikan.</li>
                                <li>Bedakan fakta, analisis, dan opini secara jelas.</li>
                                <li>Berikan ruang klarifikasi dan mekanisme koreksi.</li>
                                <li>Gunakan bahasa yang dapat dipahami pembaca.</li>
                            </ul>
                        </aside>
                        <article>
                            <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-slate-700 md:text-lg" />
                            <Link href="/berita" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-md bg-slate-950 px-5 font-semibold text-white hover:bg-slate-800">
                                Jelajahi berita <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </article>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
