import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';

const fallbackNavigation = [
    { id: 'home', label: 'Beranda', href: '/' },
    {
        id: 'about',
        label: 'Tentang',
        href: '/tentang',
        children: [
            { id: 'head-office', label: 'Kantor Pusat PT Narmada', href: '/tentang#kantor-pusat' },
            { id: 'factory-one', label: 'Pabrik 1 (Selat)', href: '/tentang#pabrik-1' },
            { id: 'factory-two', label: 'Pabrik 2 (Lingsar)', href: '/tentang#pabrik-2' },
        ],
    },
    { id: 'products', label: 'Produk', href: '/produk' },
    { id: 'news', label: 'Berita', href: '/berita', module: 'posts' },
    { id: 'gallery', label: 'Galeri', href: '/galeri', module: 'site_content' },
    { id: 'contact', label: 'Kontak Kami', href: '/kontak-kami' },
];

function NavigationLink({ item, mobile = false, child = false, footer = false, onNavigate }) {
    const className = mobile
        ? 'block min-h-11 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-900'
        : footer
            ? 'text-slate-300 transition-colors hover:text-white'
            : child
                ? 'block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-900'
                : 'rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-900';
    const external = /^https?:\/\//i.test(item.href);
    const props = {
        className,
        target: item.open_in_new_tab ? '_blank' : undefined,
        rel: item.open_in_new_tab && external ? 'noopener noreferrer' : undefined,
        onClick: onNavigate,
    };

    return external
        ? <a href={item.href} {...props}>{item.label}</a>
        : <Link href={item.href} {...props}>{item.label}</Link>;
}

function NavigationItems({ items, mobile = false, onNavigate }) {
    return items.map((item) => {
        if (!item.children?.length) {
            return (
                <div key={item.id}>
                    <NavigationLink item={item} mobile={mobile} onNavigate={onNavigate} />
                </div>
            );
        }

        return (
            <div key={item.id} className={mobile ? '' : 'relative'}>
                <details className="group relative">
                    <summary
                        className={mobile
                            ? 'flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 [&::-webkit-details-marker]:hidden'
                            : 'flex h-10 cursor-pointer list-none items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-900 group-open:bg-blue-50 group-open:text-blue-900 [&::-webkit-details-marker]:hidden'}
                    >
                        {item.label}
                        <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className={mobile
                        ? 'ml-3 border-l border-blue-100 pl-2'
                        : 'absolute right-0 top-full z-50 mt-2 min-w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-blue-950/10'}
                    >
                        <NavigationLink item={item} mobile={mobile} child onNavigate={onNavigate} />
                        {!mobile && <div className="my-1 border-t border-slate-100" />}
                        {item.children.map((child) => (
                            <NavigationLink key={child.id} item={child} mobile={mobile} child onNavigate={onNavigate} />
                        ))}
                    </div>
                </details>
            </div>
        );
    });
}

export default function NarmadaLayout({ children, settings }) {
    const { publicNavigation, modules } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const websiteName = settings?.website_name || 'Narmada';
    const logoUrl = settings?.brand_logo_url || 'https://narmada.co.id/logo.png';
    const navigation = publicNavigation?.length
        ? publicNavigation
        : fallbackNavigation.filter((item) => !item.module || modules?.[item.module] !== false);
    const footerNavigation = navigation.flatMap((item) => [item, ...(item.children || [])]);
    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="min-h-screen bg-white text-slate-950">
            <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 md:px-6">
                    <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Narmada, beranda">
                        <img src={logoUrl} alt="Narmada" className="h-10 w-auto max-w-[8rem] object-contain" />
                        <span className="hidden h-8 w-px bg-slate-200 sm:block" />
                        <span className="hidden text-[10px] font-bold uppercase leading-4 tracking-[0.15em] text-blue-800 sm:block">Air minum<br />dalam kemasan</span>
                    </Link>

                    <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
                        <NavigationItems items={navigation} />
                    </nav>

                    <Link href="/kontak-kami" className="hidden min-h-10 items-center rounded-full bg-orange-400 px-5 text-sm font-bold text-blue-950 transition-colors hover:bg-orange-300 md:inline-flex">
                        Hubungi Kami
                    </Link>

                    <button
                        type="button"
                        className="grid h-11 w-11 place-items-center rounded-full border border-blue-100 text-blue-900 transition-colors hover:bg-blue-50 md:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
                    </button>
                </div>

                {menuOpen && (
                    <nav id="mobile-navigation" aria-label="Navigasi utama" className="border-t border-blue-100 bg-white px-4 py-3 md:hidden">
                        <div className="mx-auto grid max-w-7xl gap-1">
                            <NavigationItems items={navigation} mobile onNavigate={closeMenu} />
                            <Link href="/kontak-kami" onClick={closeMenu} className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-orange-400 px-5 text-sm font-bold text-blue-950">
                                Hubungi Kami
                            </Link>
                        </div>
                    </nav>
                )}
            </header>

            {children}

            <footer className="bg-[#092b62] text-blue-100">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1fr_auto] md:px-6 md:py-14">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <img src={logoUrl} alt="Narmada" className="h-9 w-auto max-w-[7rem] rounded bg-white px-2 py-1 object-contain" />
                            <span className="text-sm font-bold text-white">{websiteName}</span>
                        </Link>
                        <p className="mt-4 max-w-md text-sm leading-6 text-blue-100/75">
                            Jelajahi informasi produk, kemasan, berita, dan lokasi Narmada.
                        </p>
                        <p className="mt-5 text-xs text-blue-100/60">{settings?.company_name || 'PT Narmada'}</p>
                    </div>
                    <nav aria-label="Navigasi footer" className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
                        {footerNavigation.map((item) => (
                            <NavigationLink key={item.id} item={item} footer />
                        ))}
                    </nav>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between md:px-6">
                        <span>© {new Date().getFullYear()} Narmada</span>
                        <span>Informasi produk mengikuti keterangan publik Narmada.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
