import { Head, Link } from '@inertiajs/react';
import Layout from './Layout';
import ProductImage from '../../../Components/Website/ProductImage';
import { ArrowRight } from 'lucide-react';

export default function Products({ products, settings }) {
    return (
        <Layout settings={settings}>
            <Head title="Produk Tirta Lembah">
                <meta name="description" content="Lihat contoh pilihan produk air minum Tirta Lembah dalam kemasan galon, botol, dan cup." />
            </Head>
            <main>
                <section className="bg-[#eff7ff]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Katalog produk</p>
                        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">Pilihan kemasan Tirta Lembah.</h1>
                        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Jelajahi pilihan galon, botol, dan cup beserta ukuran dan isi per kartonnya.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <article key={product.slug} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5">
                                <ProductImage product={product} className="aspect-[4/3]" />
                                <div className="p-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{product.category}</p>
                                    <h2 className="mt-2 text-xl font-bold text-slate-950">{product.name}</h2>
                                    <p className="mt-1 text-3xl font-extrabold tracking-tight text-blue-900">{product.size}</p>
                                    <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">{product.description}</p>
                                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                        <span className="text-sm font-semibold text-slate-700">{product.pack}</span>
                                        <Link href="/kontak-kami" aria-label={`Tanyakan ${product.name} ${product.size}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-800 transition-colors hover:bg-orange-100 hover:text-orange-700">
                                            <ArrowRight aria-hidden="true" className="h-5 w-5" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-8 text-xs leading-5 text-slate-500">Semua nama, ukuran, dan isi kemasan pada sample ini bersifat fiktif dan perlu disesuaikan dengan bisnis Anda.</p>
                </section>
            </main>
        </Layout>
    );
}
