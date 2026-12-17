import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Landmark, UsersRound } from 'lucide-react';
import Layout from './Layout';

export default function Governance({ settings, team }) {
    return (
        <Layout settings={settings}>
            <Head title="Pemerintahan Desa Wana Asri">
                <meta name="description" content="Struktur dan fungsi perangkat pemerintahan Desa Wana Asri." />
            </Head>
            <main>
                <section className="bg-[#e8f1e6]">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                            <Landmark className="h-4 w-4" aria-hidden="true" /> Pemerintahan
                        </p>
                        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-emerald-950 md:text-6xl">Struktur pemerintahan yang transparan dan mudah dikenali.</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Pelajari fungsi perangkat desa dan jalur koordinasi untuk pelayanan warga.</p>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {team.map((member) => (
                            <article key={member.id} className="rounded-xl border border-emerald-950/10 bg-white p-6">
                                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-900">
                                    <UsersRound className="h-6 w-6" aria-hidden="true" />
                                </span>
                                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">{member.subtitle}</p>
                                <h2 className="mt-2 text-xl font-semibold">{member.title}</h2>
                                <p className="mt-3 text-sm leading-6 text-slate-600">{member.excerpt}</p>
                            </article>
                        ))}
                    </div>
                    <div className="mt-10 rounded-2xl bg-emerald-950 p-7 text-white md:flex md:items-center md:justify-between md:p-9">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Butuh bantuan?</p>
                            <h2 className="mt-2 text-2xl font-semibold">Hubungi kantor desa untuk memastikan jalur layanan.</h2>
                        </div>
                        <Link href="/kontak" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-md bg-orange-600 px-5 font-semibold hover:bg-orange-500 md:mt-0">
                            Hubungi kantor <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
