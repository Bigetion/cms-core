import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import WebsiteLayout from '../../../Layouts/WebsiteLayout';
import { Button } from '../../../Components/UI/button';
import { Input } from '../../../Components/UI/input';
import { Label } from '../../../Components/UI/label';
import { Textarea } from '../../../Components/UI/textarea';
import RichTextContent from '../../../Components/RichTextContent';
import { ArrowLeft, CalendarDays, FileText, MessageSquareText, Send } from 'lucide-react';

function formatDate(value) {
    if (!value) return '';

    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(value));
}

export default function Show({ post, comments, settings }) {
    const robots = `${post.robots_index ? 'index' : 'noindex'},${post.robots_follow ? 'follow' : 'nofollow'}`;
    const description = post.seo_description || post.excerpt || settings?.website_description;
    const form = useForm({ author_name: '', author_email: '', content: '' });
    const { flash } = usePage().props;
    const [showForm, setShowForm] = useState(false);

    function submitComment(event) {
        event.preventDefault();
        form.post(`/blog/${post.slug}/comments`, {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <WebsiteLayout settings={settings}>
            <Head title={post.seo_title || post.title}>
                {description && <meta name="description" content={description} />}
                <meta name="robots" content={robots} />
                {post.canonical_url && <link rel="canonical" href={post.canonical_url} />}
                <meta property="og:type" content="article" />
                <meta property="og:site_name" content={settings?.website_name || 'CoreCMS'} />
                <meta property="og:title" content={post.seo_title || post.title} />
                {description && <meta property="og:description" content={description} />}
                {post.featured_image && <meta property="og:image" content={post.featured_image.url} />}
                {post.canonical_url && <meta property="og:url" content={post.canonical_url} />}
            </Head>
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
                <div className="mx-auto max-w-4xl">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-950">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali ke artikel
                    </Link>
                    <article className="mt-8">
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                            {post.category && (
                                <Link href={`/blog?category=${encodeURIComponent(post.category.slug)}`} className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100">
                                    {post.category.name}
                                </Link>
                            )}
                            <span className="inline-flex items-center gap-1.5 text-slate-500">
                                <CalendarDays className="h-4 w-4" aria-hidden="true" /> {formatDate(post.published_at)}
                            </span>
                        </div>
                        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-5xl">{post.title}</h1>
                        {post.excerpt && <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>}
                        {post.featured_image ? (
                            <img src={post.featured_image.url} alt={post.featured_image.alt} className="mt-8 aspect-[16/9] w-full rounded-2xl border border-slate-200 object-cover shadow-sm" />
                        ) : (
                            <div className="relative mt-8 grid aspect-[16/7] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-950 via-sky-800 to-emerald-700">
                                <div className="absolute -right-14 -top-20 h-72 w-72 rounded-full border border-white/10" />
                                <div className="absolute -bottom-32 -left-12 h-80 w-80 rounded-full border border-white/10" />
                                <FileText className="relative h-14 w-14 text-white/85" strokeWidth={1.4} aria-hidden="true" />
                            </div>
                        )}
                        <div className="mx-auto mt-10 max-w-3xl">
                            <RichTextContent
                                content={post.content}
                                className="rich-text-content text-base leading-8 text-slate-700 md:text-lg"
                            />
                            {post.tags.length > 0 && (
                                <div className="mt-9 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-6">
                                    <span className="mr-1 text-sm font-semibold text-slate-700">Topik:</span>
                                    {post.tags.map((tag) => (
                                        <Link key={tag.slug} href={`/blog?tag=${encodeURIComponent(tag.slug)}`} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200">
                                            {tag.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                    <div className="mt-12 border-t border-slate-200 pt-6">
                        <Button asChild variant="secondary"><Link href="/blog"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua artikel</Link></Button>
                    </div>
                    <section className="mt-12 border-t border-slate-200 pt-8" aria-labelledby="comments-heading">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-700">
                                    <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Diskusi
                                </p>
                                <h2 id="comments-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                                    Komentar ({post.approved_comments_count})
                                </h2>
                            </div>
                            {post.comments_enabled && (
                                <Button type="button" variant="secondary" onClick={() => setShowForm((visible) => !visible)}>
                                    {showForm ? 'Tutup form' : 'Tulis komentar'}
                                </Button>
                            )}
                        </div>

                        {flash?.success && (
                            <div role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                                {flash.success}
                            </div>
                        )}

                        {showForm && post.comments_enabled && (
                            <form onSubmit={submitComment} className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-2 md:p-6">
                                <div className="space-y-2">
                                    <Label htmlFor="comment-name">Nama</Label>
                                    <Input id="comment-name" autoComplete="name" value={form.data.author_name} onChange={(event) => form.setData('author_name', event.target.value)} aria-invalid={Boolean(form.errors.author_name)} />
                                    {form.errors.author_name && <p className="text-sm text-red-600">{form.errors.author_name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="comment-email">Email (tidak ditampilkan)</Label>
                                    <Input id="comment-email" type="email" autoComplete="email" value={form.data.author_email} onChange={(event) => form.setData('author_email', event.target.value)} aria-invalid={Boolean(form.errors.author_email)} />
                                    {form.errors.author_email && <p className="text-sm text-red-600">{form.errors.author_email}</p>}
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="comment-content">Komentar</Label>
                                    <Textarea id="comment-content" className="min-h-28" value={form.data.content} onChange={(event) => form.setData('content', event.target.value)} aria-invalid={Boolean(form.errors.content)} />
                                    {form.errors.content && <p className="text-sm text-red-600">{form.errors.content}</p>}
                                    <p className="text-xs text-slate-500">Komentar ditinjau moderator sebelum ditampilkan.</p>
                                </div>
                                <div className="md:col-span-2">
                                    <Button type="submit" disabled={form.processing}>
                                        <Send className="h-4 w-4" aria-hidden="true" /> {form.processing ? 'Mengirim…' : 'Kirim komentar'}
                                    </Button>
                                </div>
                            </form>
                        )}

                        <div className="mt-6 space-y-4">
                            {comments.length ? comments.map((comment) => (
                                <article key={comment.id} className="rounded-xl border border-slate-200 bg-white p-5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-semibold text-slate-900">{comment.author_name}</h3>
                                        <time dateTime={comment.created_at} className="text-xs text-slate-500">{formatDate(comment.created_at)}</time>
                                    </div>
                                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">{comment.content}</p>
                                </article>
                            )) : (
                                <p className="rounded-xl border border-dashed border-slate-300 px-5 py-8 text-center text-sm text-slate-500">
                                    Belum ada komentar. Jadilah yang pertama berdiskusi.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </WebsiteLayout>
    );
}
