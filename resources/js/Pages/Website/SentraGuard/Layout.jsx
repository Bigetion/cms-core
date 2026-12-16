import { Link, usePage } from '@inertiajs/react';
import { Button } from '../../../Components/UI/button';
import { ShieldCheck, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const fallbackNavigation = [
    { id: 'home', label: 'Beranda', href: '/' },
    { id: 'packages', label: 'Paket CCTV', href: '/paket-cctv', module: 'cctv' },
    { id: 'services', label: 'Layanan', href: '/layanan', module: 'site_content' },
    { id: 'articles', label: 'Artikel', href: '/blog', module: 'posts' },
    { id: 'contact', label: 'Kontak', href: '/kontak' },
    { id: 'about', label: 'Tentang', href: '/tentang' },
];

function NavigationLink({ item, mobile = false, child = false, footer = false }) {
    const className = mobile
        ? 'block rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50'
        : footer
            ? 'text-slate-300 hover:text-white'
            : child
            ? 'block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'
            : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950';
    const external = /^https?:\/\//i.test(item.href);
    const props = {
        className,
        target: item.open_in_new_tab ? '_blank' : undefined,
        rel: item.open_in_new_tab && external ? 'noopener noreferrer' : undefined,
    };

    return external
        ? <a href={item.href} {...props}>{item.label}</a>
        : <Link href={item.href} {...props}>{item.label}</Link>;
}

function NavigationItems({ items, mobile = false }) {
    return items.map((item) => {
        if (!item.children?.length) {
            return (
                <div key={item.id}>
                    <NavigationLink item={item} mobile={mobile} />
                </div>
            );
        }

        return (
            <div key={item.id} className={mobile ? '' : 'relative'}>
                <details className="group relative">
                    <summary
                        className={mobile
                            ? 'flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 [&::-webkit-details-marker]:hidden'
                            : 'flex h-9 cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 group-open:bg-slate-100 group-open:text-slate-950 [&::-webkit-details-marker]:hidden'}
                    >
                        {item.label}
                        <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className={mobile
                        ? 'ml-3 border-l border-slate-200 pl-2'
                        : 'absolute right-0 top-full z-50 mt-1 min-w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl'}
                    >
                        <NavigationLink item={item} mobile={mobile} child />
                        {!mobile && <div className="my-1 border-t border-slate-100" />}
                        {item.children.map((child) => (
                            <NavigationLink key={child.id} item={child} mobile={mobile} child />
                        ))}
                    </div>
                </details>
            </div>
        );
    });
}

export default function SentraGuardLayout({ children, settings }) {
    const { publicNavigation, modules } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const whatsapp = settings?.whatsapp_number;
    const websiteName = settings?.website_name || 'SentraGuard CCTV & Security';
    const brandName = websiteName.split(' ')[0] || 'SentraGuard';
    const navigation = publicNavigation?.length
        ? publicNavigation
        : fallbackNavigation.filter((item) => !item.module || modules?.[item.module] !== false);
    const footerNavigation = navigation.flatMap((item) => [item, ...(item.children || [])]);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-950">
            <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-700 text-white shadow-sm">
                            <ShieldCheck className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="text-sm font-bold leading-none tracking-tight">{brandName}</p>
                            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700">CCTV & Security</p>
                        </div>
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        <NavigationItems items={navigation} />
                    </nav>

                    {whatsapp ? (
                        <a
                            href={`https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Halo, saya ingin konsultasi kebutuhan CCTV.')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="hidden md:inline-flex"
                        >
                            <Button className="bg-emerald-600 hover:bg-emerald-700">Konsultasi WhatsApp</Button>
                        </a>
                    ) : null}

                    <Button type="button" variant="secondary" size="icon" className="h-10 w-10 border-slate-200 md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
                        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>

                {menuOpen && (
                    <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
                        <div className="grid gap-1">
                            <NavigationItems items={navigation} mobile />
                        </div>
                    </nav>
                )}
            </header>

            {children}

            <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:px-6">
                    <div>
                        <p className="text-base font-bold text-white">{websiteName}</p>
                        <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                            Situs demo CCTV dan keamanan yang ditampilkan melalui CoreCMS.
                            Konten dan identitas perusahaan bersifat fiktif.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
                        {footerNavigation.map((item) => (
                            <NavigationLink key={item.id} item={item} footer />
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
