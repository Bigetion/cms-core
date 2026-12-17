import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function About({ page, settings, values }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main>
                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Tentang kami</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">{page.title}</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{page.excerpt}</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                        <aside className="rounded-2xl bg-blue-950 p-6 text-white">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Nilai kerja</p>
                            <div className="mt-5 divide-y divide-white/10">
                                {values.map((value) => (
                                    <div key={value.title} className="py-4 first:pt-0">
                                        <div className="flex gap-3">
                                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                                            <div>
                                                <h2 className="font-semibold">{value.title}</h2>
                                                <p className="mt-1 text-sm leading-6 text-blue-100/75">{value.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </aside>
                        <article>
                            <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-slate-700 md:text-lg" />
                            <div className="mt-10 flex flex-wrap gap-3">
                                <Link href="/layanan" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-blue-950 px-5 font-semibold text-white hover:bg-blue-900">
                                    Lihat layanan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <Link href="/proyek" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-blue-950/20 px-5 font-semibold text-blue-950 hover:bg-blue-50">
                                    Lihat proyek <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
