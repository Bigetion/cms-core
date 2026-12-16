import { Head, Link } from '@inertiajs/react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';

export default function Show({ item, backUrl, typeLabel, settings }) {
    const externalAction = /^https?:\/\//i.test(item.action_url || '');

    return (
        <WebsiteLayout settings={settings}>
            <Head title={item.title}>
                {item.excerpt && <meta name="description" content={item.excerpt} />}
            </Head>
            <main className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
                <Button asChild variant="ghost" className="-ml-3 mb-8">
                    <Link href={backUrl}><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to {typeLabel}</Link>
                </Button>

                <article>
                    <Badge variant="success" className="mb-4">{typeLabel}</Badge>
                    {item.event_at && (
                        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-sky-800">
                            <CalendarDays aria-hidden="true" className="h-4 w-4" />
                            {new Date(item.event_at).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                        </p>
                    )}
                    <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-5xl">{item.title}</h1>
                    {item.subtitle && <p className="mt-4 text-lg font-semibold text-sky-800">{item.subtitle}</p>}
                    {item.excerpt && <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{item.excerpt}</p>}

                    {item.featured_image && (
                        <img
                            src={item.featured_image.url}
                            alt={item.featured_image.alt}
                            className="mt-8 max-h-[560px] w-full rounded-2xl border border-slate-200 object-cover"
                        />
                    )}

                    {item.body && (
                        <div className="mt-8 max-w-3xl whitespace-pre-line text-base leading-8 text-slate-700">
                            {item.body}
                        </div>
                    )}

                    {item.action_url && item.action_label && (
                        <Button asChild className="mt-8 bg-sky-700 hover:bg-sky-800">
                            {externalAction
                                ? <a href={item.action_url} target="_blank" rel="noopener noreferrer">{item.action_label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
                                : <Link href={item.action_url}>{item.action_label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>}
                        </Button>
                    )}
                </article>
            </main>
        </WebsiteLayout>
    );
}
