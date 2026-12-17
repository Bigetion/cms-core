import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Feather } from 'lucide-react';
import RichTextContent from '../../../Components/RichTextContent';
import Layout from './Layout';

export default function About({ page, settings }) {
    return (
        <Layout settings={settings}>
            <Head title={page.seo_title || page.title}>
                {page.seo_description && <meta name="description" content={page.seo_description} />}
            </Head>
            <main>
                <section className="bg-[#292929] text-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#f6d7cc]">
                            <Feather className="h-4 w-4" aria-hidden="true" /> Tentang penulis
                        </p>
                        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-medium leading-tight tracking-tight md:text-6xl">{page.title}</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#d6d0c6]">{page.excerpt}</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                        <aside className="rounded-xl border border-[#d9d4ca] bg-white p-6">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a34332]">Cara membaca</p>
                            <ul className="mt-5 space-y-4 text-sm leading-6 text-[#625e57]">
                                <li>Mulai dari judul yang paling dekat dengan pengalaman Anda.</li>
                                <li>Baca dengan pelan dan beri ruang untuk refleksi.</li>
                                <li>Gunakan kategori dan topik untuk menemukan tulisan serupa.</li>
                            </ul>
                        </aside>
                        <article>
                            <RichTextContent content={page.content} className="rich-text-content text-base leading-8 text-[#514c45] md:text-lg" />
                            <Link href="/blog" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#292929] px-5 font-semibold text-white hover:bg-[#3f3f3f]">
                                Jelajahi tulisan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </article>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
