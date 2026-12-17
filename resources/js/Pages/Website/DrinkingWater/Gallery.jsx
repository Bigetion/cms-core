import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Images } from 'lucide-react';
import Layout from './Layout';
import ProductImage from '../../../Components/Website/ProductImage';

export default function Gallery({ products, settings }) {
    return (
        <Layout settings={settings}>
            <Head title="Galeri Produk Tirta Lembah">
                <meta name="description" content="Lihat contoh pilihan kemasan produk Tirta Lembah." />
            </Head>
            <main>
                <section className="bg-[#eff7ff]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
                            <Images aria-hidden="true" className="h-4 w-4" /> Galeri
                        </p>
                        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">Kemasan Tirta Lembah</h1>
                        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Kenali contoh pilihan ukuran galon, botol, dan cup dalam katalog produk.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <article key={product.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                                <ProductImage product={product} className="aspect-[4/3]" />
                                <div className="p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800">{product.category}</p>
                                    <h2 className="mt-2 text-xl font-bold text-slate-950">{product.name} <span className="text-blue-800">{product.size}</span></h2>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="mt-10 rounded-3xl bg-blue-950 px-6 py-8 text-white md:flex md:items-center md:justify-between md:px-8">
                        <div>
                            <h2 className="text-2xl font-bold">Jelajahi katalog lengkap</h2>
                            <p className="mt-2 text-sm leading-6 text-blue-100/80">Lihat detail ukuran dan kemasan produk contoh.</p>
                        </div>
                        <Link href="/produk" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-orange-400 px-5 text-sm font-bold text-blue-950 transition-colors hover:bg-orange-300 md:mt-0">
                            Semua produk <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
