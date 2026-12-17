import { Head, Link } from '@inertiajs/react';
import { ArrowRight, FileText } from 'lucide-react';
import Layout from './Layout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Information({ settings, pages }) {
    return (
        <Layout settings={settings}>
            <Head title="Data Publik Desa Wana Asri">
                <meta name="description" content="Anggaran, laporan, regulasi, dan informasi publik Desa Wana Asri." />
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Informasi publik</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">Dokumen dan laporan yang dapat diakses masyarakat.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Publikasikan hanya dokumen yang telah disetujui dan sertakan tanggal pembaruan.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 md:grid-cols-2">
                        {pages.map((page) => (
                            <article key={page.slug} className="rounded-xl border border-emerald-950/10 bg-white p-6">
                                <FileText className="h-6 w-6 text-emerald-800" aria-hidden="true" />
                                <p className="mt-5 text-xs font-semibold text-slate-500">{formatDate(page.published_at)}</p>
                                <h2 className="mt-2 text-xl font-semibold">{page.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{page.excerpt}</p>
                                <Link href={`/data-publik/${page.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">
                                    Baca dokumen <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </Layout>
    );
}
