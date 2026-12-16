import { Head } from '@inertiajs/react';
import WebsiteLayout from '../../Layouts/WebsiteLayout';
import RichTextContent from '../../Components/RichTextContent';
import { sectionRegistry } from '../../Components/Sections/sectionRegistry';

export default function ContentPage({ page, settings, sectionMedia = {}, preview = false }) {
    const title = page.seo_title || page.title || settings?.website_name;
    const description = page.seo_description || page.excerpt || settings?.website_description;
    const robots = preview
        ? 'noindex,nofollow'
        : `${page.robots_index ? 'index' : 'noindex'},${page.robots_follow ? 'follow' : 'nofollow'}`;

    return (
        <WebsiteLayout settings={settings}>
            <Head title={title}>
                {description && <meta name="description" content={description} />}
                <meta name="robots" content={robots} />
                {!preview && page.canonical_url && <link rel="canonical" href={page.canonical_url} />}
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content={settings?.website_name || 'CoreCMS'} />
                <meta property="og:title" content={page.og_title || page.seo_title || page.title} />
                {description && <meta property="og:description" content={page.og_description || description} />}
                {page.og_image && <meta property="og:image" content={page.og_image.url} />}
                {!preview && page.canonical_url && <meta property="og:url" content={page.canonical_url} />}
            </Head>
            <main className="mx-auto max-w-4xl px-4 py-14 md:px-6 md:py-20">
                <article>
                    {preview && <div className="preview-banner">Draft preview</div>}
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Informasi</p>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-950">{page.title}</h1>
                    {page.excerpt && <p className="mt-4 text-lg leading-8 text-slate-600">{page.excerpt}</p>}
                    {page.content && (
                        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-base leading-8 text-slate-700 md:p-8">
                            <RichTextContent content={page.content} />
                        </div>
                    )}
                    {(page.sections || []).filter((section) => section.enabled).map((section) => {
                        const Renderer = sectionRegistry[section.type];

                        return Renderer
                            ? <Renderer
                                key={section.id}
                                data={section.data}
                                media={sectionMedia[section.data?.imageId]}
                                settings={settings}
                            />
                            : null;
                    })}
                </article>
            </main>
        </WebsiteLayout>
    );
}
