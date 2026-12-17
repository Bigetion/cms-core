import { Head, Link } from '@inertiajs/react';
import { ArrowDownRight, ArrowRight, BookOpenText, Feather } from 'lucide-react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Home({ settings, featuredStory, latestStories, categories }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title={settings?.website_name || 'Jurnal Senja'}>
                <meta name="description" content={settings?.website_description} />
            </Head>
            <main className="bg-[#f8f6f1] text-[#292929]">
                <section className="mx-auto max-w-7xl px-4 pb-14 pt-12 md:px-6 md:pb-20 md:pt-20">
                    <div className="grid gap-8 border-b border-[#d9d4ca] pb-10 md:grid-cols-[1fr_auto] md:items-end">
                        <div>
                            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a34332]"><Feather className="h-4 w-4" aria-hidden="true" /> Catatan dari ruang kecil</p>
                            <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
                                Hal-hal kecil layak diceritakan.
                            </h1>
                        </div>
                        <p className="max-w-sm text-sm leading-6 text-[#625e57] md:pb-2">
                            Sebuah blog personal contoh tentang keseharian, rasa, dan perjalanan. Nama penulis serta tulisan di sini fiktif.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#777168]">Jelajahi topik</span>
                        {categories.map((category) => (
                            <Link key={category.id} href={`/blog?category=${encodeURIComponent(category.slug)}`} className="min-h-10 inline-flex items-center text-sm font-medium text-[#514c45] underline decoration-[#c7bfb1] underline-offset-4 hover:text-[#a34332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34332]">
                                {category.name}
                            </Link>
                        ))}
                    </div>

                    {featuredStory ? (
                        <article className="mt-10 grid overflow-hidden rounded-2xl bg-[#e6ded2] lg:grid-cols-[0.9fr_1.1fr]">
                            <div className="relative flex min-h-64 flex-col justify-between overflow-hidden bg-[#a34332] p-7 text-white md:min-h-80 md:p-10">
                                <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide">
                                    <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" /> Tulisan pilihan
                                </span>
                                <div className="absolute -right-10 top-12 h-60 w-60 rounded-full border border-white/20" aria-hidden="true" />
                                <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full border border-white/20" aria-hidden="true" />
                                <div className="relative z-10 mt-16">
                                    <p className="text-sm text-white/75">{featuredStory.category?.name || 'Catatan'}</p>
                                    <p className="mt-2 font-serif text-3xl leading-tight md:text-4xl">Sebuah jeda kecil, sebelum cerita berikutnya.</p>
                                </div>
                                <ArrowDownRight className="absolute bottom-8 right-8 h-8 w-8 text-white/80" aria-hidden="true" />
                            </div>
                            <div className="flex flex-col justify-center p-7 md:p-10">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a34332]">{featuredStory.category?.name || 'Tulisan terbaru'}</p>
                                <h2 className="mt-4 font-serif text-3xl font-medium leading-tight md:text-4xl">
                                    <Link href={`/blog/${featuredStory.slug}`} className="hover:text-[#a34332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34332]">{featuredStory.title}</Link>
                                </h2>
                                <p className="mt-4 max-w-xl text-base leading-7 text-[#625e57]">{featuredStory.excerpt}</p>
                                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#d4cbbd] pt-5">
                                    <time dateTime={featuredStory.published_at} className="text-sm text-[#706b63]">{formatDate(featuredStory.published_at)}</time>
                                    <Link href={`/blog/${featuredStory.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#a34332] hover:text-[#7e2e22]">
                                        Baca tulisan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ) : (
                        <div className="mt-10 rounded-xl border border-dashed border-[#c7bfb1] p-10 text-center text-[#625e57]">
                            Belum ada tulisan terbit. Aktifkan modul posts dan jalankan seeder profil ini.
                        </div>
                    )}
                </section>

                <section className="border-y border-[#e3ded5] bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-18">
                        <div className="flex flex-wrap items-end justify-between gap-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a34332]">Dari halaman-halaman terbaru</p>
                                <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">Baca pelan-pelan.</h2>
                            </div>
                            <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#a34332] hover:text-[#7e2e22]">
                                Semua tulisan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="mt-8 grid gap-x-8 md:grid-cols-3">
                            {latestStories.map((story, index) => (
                                <article key={story.id} className="border-t border-[#d9d4ca] py-5">
                                    <p className="font-mono text-xs text-[#8a8378]">0{index + 1} / {story.category?.name || 'Catatan'}</p>
                                    <h3 className="mt-4 font-serif text-2xl font-medium leading-snug hover:text-[#a34332]">
                                        <Link href={`/blog/${story.slug}`}>{story.title}</Link>
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-[#625e57]">{story.excerpt}</p>
                                    <time dateTime={story.published_at} className="mt-5 block text-xs text-[#8a8378]">{formatDate(story.published_at)}</time>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                    <div className="grid gap-6 rounded-2xl border border-[#d9d4ca] p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:p-9">
                        <div className="grid h-14 w-14 place-items-center rounded-full bg-[#a34332] text-white"><Feather className="h-6 w-6" aria-hidden="true" /></div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a34332]">Tentang penulis</p>
                            <h2 className="mt-2 font-serif text-2xl font-medium">Ruang untuk suara dan sudut pandang pribadi.</h2>
                            <p className="mt-2 text-sm leading-6 text-[#625e57]">Gunakan halaman ini untuk memperkenalkan penulis, tujuan blog, dan cara menghubunginya.</p>
                        </div>
                        <Link href="/tentang" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#a34332] hover:text-[#7e2e22]">
                            Kenali blog ini <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>
        </WebsiteLayout>
    );
}
