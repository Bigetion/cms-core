import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Landmark, Menu, X } from 'lucide-react';
import { useState } from 'react';

const fallbackNavigation = [
    { id: 'home', label: 'Beranda', href: '/' },
    { id: 'profile', label: 'Profil Desa', href: '/profil-desa' },
    { id: 'government', label: 'Pemerintahan', href: '/pemerintahan', module: 'site_content' },
    { id: 'potential', label: 'Potensi Desa', href: '/potensi-desa' },
    { id: 'services', label: 'Layanan', href: '/layanan', module: 'site_content' },
    { id: 'announcements', label: 'Pengumuman', href: '/pengumuman', module: 'site_content' },
    { id: 'information', label: 'Data Publik', href: '/data-publik' },
    { id: 'gallery', label: 'Galeri', href: '/galeri', module: 'site_content' },
    { id: 'contact', label: 'Kontak', href: '/kontak' },
];

function NavigationLink({ item, mobile = false, onNavigate }) {
    const className = mobile
        ? 'block min-h-11 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50'
        : 'inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-900';

    return (
        <Link href={item.href} className={className} onClick={onNavigate}>
            {item.label}
        </Link>
    );
}

function NavigationItems({ items, mobile = false, onNavigate }) {
    return items.map((item) => {
        if (!item.children?.length) {
            return <NavigationLink key={item.id} item={item} mobile={mobile} onNavigate={onNavigate} />;
        }

        return (
            <details key={item.id} className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className={mobile ? 'ml-3 border-l border-emerald-100 pl-2' : 'absolute mt-2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl'}>
                    <NavigationLink item={item} mobile={mobile} onNavigate={onNavigate} />
                    {item.children.map((child) => (
                        <NavigationLink key={child.id} item={child} mobile={mobile} onNavigate={onNavigate} />
                    ))}
                </div>
            </details>
        );
    });
}

export default function VillageLayout({ children, settings }) {
    const { publicNavigation, modules } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const websiteName = settings?.website_name || 'Desa Wana Asri';
    const navigation = publicNavigation?.length
        ? publicNavigation
        : fallbackNavigation.filter((item) => !item.module || modules?.[item.module]);
    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="min-h-screen bg-[#f5f8f3] text-slate-950">
            <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-emerald-950 px-4 py-3 text-sm font-bold text-white focus:translate-y-0">
                Lewati ke konten
            </a>
            <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
                    <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${websiteName}, beranda`}>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-950 text-white">
                            <Landmark className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                            <span className="block truncate text-sm font-bold text-slate-950">{websiteName}</span>
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">Portal desa</span>
                        </span>
                    </Link>

                    <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
                        <NavigationItems items={navigation} />
                    </nav>

                    <button
                        type="button"
                        className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-slate-700 hover:bg-emerald-50 lg:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                        aria-expanded={menuOpen}
                        aria-controls="village-mobile-navigation"
                    >
                        {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                    </button>
                </div>

                {menuOpen && (
                    <nav id="village-mobile-navigation" aria-label="Navigasi mobile" className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
                        <NavigationItems items={navigation} mobile onNavigate={closeMenu} />
                    </nav>
                )}
            </header>

            <div id="main-content">{children}</div>

            <footer className="bg-emerald-950 text-emerald-50">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:px-6">
                    <div>
                        <p className="text-lg font-bold">{websiteName}</p>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/75">{settings?.website_description}</p>
                        <p className="mt-4 text-xs text-emerald-100/60">{settings?.address}</p>
                    </div>
                    <nav aria-label="Navigasi footer" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                        {navigation.map((item) => (
                            <Link key={item.id} href={item.href} className="min-h-11 py-2 text-emerald-100 hover:text-white">
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-emerald-100/60 sm:flex-row sm:justify-between md:px-6">
                        <span>© {new Date().getFullYear()} {websiteName}</span>
                        <span>Contoh portal desa untuk demonstrasi CoreCMS.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
