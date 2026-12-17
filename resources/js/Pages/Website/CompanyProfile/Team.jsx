import { Head, Link } from '@inertiajs/react';
import { ArrowRight, UsersRound } from 'lucide-react';
import Layout from './Layout';

export default function Team({ settings, team }) {
    return (
        <Layout settings={settings}>
            <Head title="Tim Lentera Energi">
                <meta name="description" content="Tim lintas teknik, proyek, hubungan klien, dan operasi Lentera Energi." />
            </Head>
            <main>
                <section className="bg-[#f3f6f7]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Tim</p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-blue-950 md:text-6xl">Keahlian yang bekerja bersama.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Satu tim lintas teknik, proyek, hubungan klien, dan operasi untuk menjaga keputusan tetap terarah.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {team.map((member) => (
                            <article key={member.id} className="rounded-xl border border-slate-200 bg-white p-6">
                                <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-blue-900">
                                    <UsersRound className="h-6 w-6" aria-hidden="true" />
                                </span>
                                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{member.subtitle}</p>
                                <h2 className="mt-2 text-xl font-semibold">{member.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{member.excerpt}</p>
                            </article>
                        ))}
                    </div>
                    <Link href="/kontak" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-md bg-blue-950 px-5 font-semibold text-white hover:bg-blue-900">
                        Hubungi tim <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </section>
            </main>
        </Layout>
    );
}
