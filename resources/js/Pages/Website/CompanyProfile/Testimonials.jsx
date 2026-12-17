import { Head } from '@inertiajs/react';
import { Star } from 'lucide-react';
import Layout from './Layout';

export default function Testimonials({ settings, testimonials }) {
    return (
        <Layout settings={settings}>
            <Head title="Testimoni Lentera Energi">
                <meta name="description" content="Testimoni fiktif dari klien contoh Lentera Energi." />
            </Head>
            <main>
                <section className="bg-blue-950 text-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Testimoni</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Percakapan yang membangun kejelasan.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100/75">Testimoni pada sample ini bersifat fiktif dan dapat diganti dengan bukti klien yang telah disetujui.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 md:grid-cols-2">
                        {testimonials.map((testimonial) => (
                            <article key={testimonial.id} className="rounded-xl border border-slate-200 bg-white p-6">
                                <div className="flex gap-1 text-amber-500" aria-label={`${testimonial.rating} dari 5 bintang`}>
                                    {Array.from({ length: testimonial.rating || 5 }, (_, index) => (
                                        <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                                    ))}
                                </div>
                                <p className="mt-5 text-base leading-7 text-slate-700">{testimonial.excerpt}</p>
                                <p className="mt-5 font-semibold">{testimonial.title}</p>
                                <p className="mt-1 text-xs text-slate-500">{testimonial.subtitle}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </Layout>
    );
}
