import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, Droplets, FlaskConical, PackageCheck, Quote, Recycle, ShieldCheck } from 'lucide-react';
import Layout from './Layout';
import ProductImage from '../../../Components/Website/ProductImage';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Home({ drinkingWater, products, recentNews, settings }) {
    const heroProduct = products[1] || products[0];

    return (
        <Layout settings={settings}>
            <Head title={settings?.website_name || drinkingWater.name}>
                <meta name="description" content={settings?.website_description || 'Kenali pilihan produk air minum Tirta Lembah.'} />
            </Head>
            <main>
                <section className="relative isolate overflow-hidden bg-[#eff7ff]">
                    <div aria-hidden="true" className="absolute -right-36 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-200/60 blur-3xl" />
                    <div aria-hidden="true" className="absolute -bottom-48 left-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-orange-100/70 blur-3xl" />
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1fr_.85fr] lg:items-center lg:py-24">
                        <div className="relative z-10">
                            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-800">
                                <Droplets aria-hidden="true" className="h-4 w-4" /> Air minum Tirta Lembah
                            </p>
                            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 md:text-6xl">
                                Kesegaran untuk <span className="text-blue-800">setiap momen.</span>
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                                Temukan pilihan kemasan Tirta Lembah - dari galon hingga botol dan cup untuk berbagai kebutuhan.
                            </p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link href="/produk" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-800 px-6 text-sm font-bold text-white transition-colors hover:bg-blue-900">
                                    Jelajahi produk <ArrowRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                                <Link href="/tentang" className="inline-flex min-h-12 items-center justify-center rounded-full border border-blue-200 bg-white px-6 text-sm font-bold text-blue-900 transition-colors hover:bg-blue-50">
                                    Tentang Tirta Lembah
                                </Link>
                            </div>
                            <p className="mt-6 text-xs leading-5 text-slate-500">Merek, produk, dan informasi pada situs ini bersifat fiktif untuk contoh CoreCMS.</p>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div aria-hidden="true" className="absolute inset-5 rounded-[42%] bg-blue-700/10 blur-2xl" />
                            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/70 p-3 shadow-[0_35px_90px_-40px_rgba(16,74,153,0.5)]">
                                <ProductImage product={heroProduct} className="aspect-[4/4.2] rounded-[1.5rem]" />
                                <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{heroProduct.category}</p>
                                        <p className="mt-1 text-xl font-bold text-slate-950">{heroProduct.size}</p>
                                    </div>
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-orange-400 text-blue-950">
                                        <Droplets aria-hidden="true" className="h-5 w-5" />
                                    </span>
                                </div>
                            </div>
                            <div className="absolute -left-4 top-12 hidden rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-lg sm:block">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700">Pilihan kemasan</p>
                                <p className="mt-1 text-sm font-bold text-slate-900">Galon · Botol · Cup</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-b border-blue-100 bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-7 md:grid-cols-4 md:px-6">
                        {drinkingWater.stats.map((stat) => (
                            <div key={stat.label} className="border-l border-blue-100 px-4">
                                <p className="text-2xl font-extrabold text-blue-900">{stat.value}</p>
                                <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-label="Informasi Tirta Lembah" className="border-y border-blue-100 bg-white">
                    <div className="mx-auto grid max-w-7xl gap-1 px-4 py-5 sm:grid-cols-3 md:px-6">
                        {[
                            [PackageCheck, 'Ragam ukuran', 'Pilihan kemasan galon, botol, dan cup'],
                            [FlaskConical, 'Proses terinformasi', 'Contoh profil menjelaskan tahapan filtrasi dan pengujian'],
                            [Recycle, 'Kemasan', 'Informasi publik menyoroti kemasan yang dapat didaur ulang'],
                        ].map(([Icon, title, description]) => (
                            <div key={title} className="flex items-start gap-3 rounded-2xl px-3 py-4 sm:px-5">
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-800">
                                    <Icon aria-hidden="true" className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-slate-950">{title}</p>
                                    <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Katalog Tirta Lembah</p>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Temukan ukuran yang sesuai.</h2>
                            <p className="mt-3 leading-7 text-slate-600">Kenali berbagai pilihan kemasan dalam satu tempat.</p>
                        </div>
                        <Link href="/produk" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 transition-colors hover:text-orange-600">
                            Lihat semua produk <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {products.map((product) => (
                            <article key={product.slug} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5">
                                <ProductImage product={product} className="aspect-[4/3]" />
                                <div className="p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{product.category}</p>
                                    <h3 className="mt-2 text-lg font-bold text-slate-950">{product.name}</h3>
                                    <p className="mt-1 text-2xl font-extrabold tracking-tight text-blue-900">{product.size}</p>
                                    <p className="mt-3 text-sm leading-6 text-slate-600">{product.pack}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="bg-blue-950 text-white">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">Tentang Tirta Lembah</p>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Merek contoh untuk kebutuhan air minum sehari-hari.</h2>
                        </div>
                        <div>
                            <p className="max-w-2xl text-base leading-8 text-blue-100/80">
                                Tirta Lembah adalah merek fiktif yang memperlihatkan cara menyajikan profil produk, proses, dan pilihan kemasan dalam CoreCMS.
                            </p>
                            <Link href="/tentang" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-blue-950 transition-colors hover:bg-blue-50">
                                Kenali Tirta Lembah <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
                                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Proses
                            </p>
                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Kualitas dijelaskan melalui tahapan.</h2>
                            <p className="mt-4 leading-7 text-slate-600">Contoh alur proses untuk membantu pelanggan memahami cara informasi kualitas disampaikan.</p>
                            <Link href="/kualitas" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 hover:text-orange-600">
                                Pelajari standar <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {drinkingWater.process.map((step, index) => (
                                <article key={step.title} className="rounded-2xl border border-blue-100 bg-white p-5">
                                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-800">
                                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <p className="mt-4 text-xs font-bold text-blue-700">TAHAP 0{index + 1}</p>
                                    <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-[#f7f9fc]">
                    <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                        <div className="flex flex-wrap items-end justify-between gap-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Pengalaman pengguna</p>
                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Cerita contoh dari pelanggan.</h2>
                            </div>
                            <Link href="/distribusi" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 hover:text-orange-600">
                                Kanal distribusi <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-8 grid gap-4 md:grid-cols-3">
                            {drinkingWater.testimonials.map((testimonial) => (
                                <article key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                                    <Quote className="h-6 w-6 text-blue-800" aria-hidden="true" />
                                    <p className="mt-5 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
                                    <p className="mt-5 font-bold text-slate-950">{testimonial.name}</p>
                                    <p className="mt-1 text-xs text-slate-500">{testimonial.role}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {recentNews.length > 0 && (
                    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                        <div className="mb-8 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Kabar Tirta Lembah</p>
                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Cerita dan informasi terbaru.</h2>
                            </div>
                            <Link href="/blog" className="hidden items-center gap-2 text-sm font-bold text-blue-800 hover:text-orange-600 sm:inline-flex">
                                Semua berita <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid gap-5 md:grid-cols-3">
                            {recentNews.map((news) => (
                                <article key={news.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                                    {news.featured_image ? (
                                        <img src={news.featured_image.url} alt={news.featured_image.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                                    ) : (
                                        <div className="grid aspect-[16/10] place-items-center bg-gradient-to-br from-blue-100 to-sky-50 text-blue-800">
                                            <Droplets aria-hidden="true" className="h-10 w-10" strokeWidth={1.4} />
                                        </div>
                                    )}
                                    <div className="p-5">
                                        <p className="text-xs font-medium text-slate-500">{formatDate(news.published_at)}</p>
                                        <h3 className="mt-3 text-lg font-bold leading-snug text-slate-950">{news.title}</h3>
                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{news.excerpt}</p>
                                        <Link href={`/blog/${news.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:text-orange-600">
                                            Baca selengkapnya <ArrowRight aria-hidden="true" className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                <section className="px-4 pb-16 md:px-6 md:pb-20">
                    <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#f7f9fc] px-6 py-10 md:flex md:items-center md:justify-between md:px-10 md:py-12">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Hubungi kami</p>
                            <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">Ada pertanyaan tentang produk Tirta Lembah?</h2>
                            <p className="mt-3 text-sm leading-6 text-slate-600">Kirim pesan melalui formulir kontak.</p>
                        </div>
                        <Link href="/kontak-kami" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-orange-400 px-6 text-sm font-bold text-blue-950 transition-colors hover:bg-orange-300 md:mt-0">
                            Hubungi kami <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
