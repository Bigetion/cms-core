import { Head, Link } from '@inertiajs/react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent } from '../../../Components/UI/card';
import { ArrowRight, CalendarDays, Image as ImageIcon, Quote, Star, Users } from 'lucide-react';

function ContentVisual({ item, type }) {
    if (item.featured_image) {
        return (
            <img
                src={item.featured_image.url}
                alt={item.featured_image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
        );
    }

    const Icon = type === 'team_member' ? Users : type === 'gallery' ? ImageIcon : Quote;

    return (
        <div className="grid h-full w-full place-items-center bg-gradient-to-br from-sky-100 via-white to-emerald-50 text-sky-700">
            <Icon aria-hidden="true" className="h-9 w-9 opacity-70" strokeWidth={1.5} />
        </div>
    );
}

function ItemCard({ item, type }) {
    const dateValue = item.event_at || item.published_at;

    return (
        <Card className="group flex h-full flex-col overflow-hidden border-slate-200 transition-shadow hover:shadow-lg">
            <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <ContentVisual item={item} type={type} />
            </div>
            <CardContent className="flex flex-1 flex-col p-5">
                {type === 'testimonial' && item.rating ? (
                    <div role="img" className="mb-3 flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }, (_, index) => (
                            <Star
                                key={index}
                                aria-hidden="true"
                                className={`h-4 w-4 ${index < item.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                            />
                        ))}
                    </div>
                ) : null}
                {type === 'announcement' && dateValue ? (
                    <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-sky-800">
                        <CalendarDays aria-hidden="true" className="h-4 w-4" />
                        {new Date(dateValue).toLocaleDateString('id-ID', { dateStyle: 'medium' })}
                    </p>
                ) : null}
                <h2 className="text-lg font-bold leading-snug text-slate-950">{item.title}</h2>
                {item.subtitle && <p className="mt-1 text-sm font-medium text-sky-800">{item.subtitle}</p>}
                {item.excerpt && <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{item.excerpt}</p>}
                {item.detail_url && (
                    <Button asChild variant="ghost" className="mt-4 justify-start px-0 text-sky-800 hover:bg-transparent hover:text-sky-950">
                        <Link href={item.detail_url}>Read more <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}

export default function Index({ collection, items, settings }) {
    return (
        <WebsiteLayout settings={settings}>
            <Head title={collection.title} />
            <main>
                <section className="border-b border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
                    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                        <Badge variant="success" className="mb-4 border-emerald-200 bg-white">{collection.eyebrow}</Badge>
                        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-950 md:text-5xl">{collection.title}</h1>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">{collection.description}</p>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
                    {items.data.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <p className="text-lg font-semibold text-slate-900">{collection.empty}</p>
                            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">Periksa kembali nanti untuk informasi terbaru.</p>
                            <Button asChild variant="secondary" className="mt-5">
                                <Link href="/kontak">Hubungi kami <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {items.data.map((item) => <ItemCard key={item.id} item={item} type={item.type} />)}
                        </div>
                    )}
                    {items.links.length > 3 && (
                        <nav aria-label="Pagination" className="mt-8 flex flex-wrap justify-center gap-2">
                            {items.links.map((link, index) => (
                                <Button key={`${link.label}-${index}`} asChild={Boolean(link.url)} variant={link.active ? 'default' : 'secondary'} size="sm" disabled={!link.url}>
                                    {link.url
                                        ? <Link href={link.url}>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</Link>
                                        : <span>{link.label.replace(/&laquo;|&raquo;/g, '').trim()}</span>}
                                </Button>
                            ))}
                        </nav>
                    )}
                </section>
            </main>
        </WebsiteLayout>
    );
}
