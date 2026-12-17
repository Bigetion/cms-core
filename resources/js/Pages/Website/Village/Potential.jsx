import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Sprout } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function Potential({ page, settings, sectors }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Potensi desa</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">{page.title}</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{page.excerpt}</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {sectors.map((sector, index) => (
                            <article key={sector.title} className="rounded-xl border border-emerald-950/10 bg-white p-5">
                                <span className="text-xs font-bold text-emerald-800">0{index + 1}</span>
                                <Sprout className="mt-5 h-6 w-6 text-emerald-800" aria-hidden="true" />
                                <h2 className="mt-4 text-lg font-semibold">{sector.title}</h2>
                                <p className="mt-2 text-sm leading-6 text-slate-600">{sector.description}</p>
                            </article>
                        ))}
                    </div>
                    <article className="mt-10 max-w-4xl">
                        <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-slate-700 md:text-lg" />
                    </article>
                    <Link href="/galeri" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-950 px-5 font-semibold text-white hover:bg-emerald-900">
                        Lihat galeri potensi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </section>
            </main>
        </Layout>
    );
}
