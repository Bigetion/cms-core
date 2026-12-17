import { Head, Link } from '@inertiajs/react';
import { ArrowRight, MapPinned } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function Profile({ page, settings, facts }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Profil desa</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">{page.title}</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{page.excerpt}</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                        <aside>
                            <div className="rounded-2xl bg-emerald-950 p-6 text-white">
                                <MapPinned className="h-7 w-7 text-emerald-200" aria-hidden="true" />
                                <h2 className="mt-5 text-xl font-semibold">Identitas wilayah</h2>
                                <div className="mt-5 divide-y divide-white/10">
                                    {facts.map((fact) => (
                                        <div key={fact.label} className="py-4 first:pt-0">
                                            <p className="text-xs uppercase tracking-[0.14em] text-emerald-200">{fact.label}</p>
                                            <p className="mt-1 font-semibold">{fact.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                        <article>
                            <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-slate-700 md:text-lg" />
                            <div className="mt-10 flex flex-wrap gap-3">
                                <Link href="/pemerintahan" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-emerald-950 px-5 font-semibold text-white hover:bg-emerald-900">
                                    Struktur pemerintahan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href="/potensi-desa" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-emerald-900/30 px-5 font-semibold text-emerald-950 hover:bg-emerald-50">
                                    Potensi desa <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
