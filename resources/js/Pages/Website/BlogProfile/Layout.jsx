import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Feather, Menu, X } from 'lucide-react';
import { useState } from 'react';

const fallbackNavigation = [
    { id: 'home', label: 'Beranda', href: '/' },
    { id: 'posts', label: 'Tulisan', href: '/blog', module: 'posts' },
    { id: 'daily', label: 'Keseharian', href: '/blog?category=keseharian', module: 'posts' },
    { id: 'kitchen', label: 'Dapur', href: '/blog?category=dapur', module: 'posts' },
    { id: 'travel', label: 'Perjalanan', href: '/blog?category=perjalanan', module: 'posts' },
    { id: 'reflection', label: 'Refleksi', href: '/blog?category=refleksi', module: 'posts' },
    { id: 'about', label: 'Tentang', href: '/tentang' },
    { id: 'contact', label: 'Kontak', href: '/kontak' },
];

function NavigationLink({ item, mobile = false, onNavigate }) {
    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            className={mobile
                ? 'block min-h-11 rounded-lg px-3 py-3 text-sm font-semibold text-[#514c45] hover:bg-[#f1ece3]'
                : 'inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-[#514c45] hover:bg-[#f1ece3] hover:text-[#a34332]'}
        >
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
            <details key={item.id} className="group relative">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-[#514c45] hover:bg-[#f1ece3] [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className={mobile ? 'ml-3 border-l border-[#d9d4ca] pl-2' : 'absolute right-0 mt-2 min-w-52 rounded-xl border border-[#d9d4ca] bg-white p-2 shadow-xl'}>
                    <NavigationLink item={item} mobile={mobile} onNavigate={onNavigate} />
                    {item.children.map((child) => (
                        <NavigationLink key={child.id} item={child} mobile={mobile} onNavigate={onNavigate} />
                    ))}
                </div>
            </details>
        );
    });
}

export default function BlogProfileLayout({ children, settings }) {
    const { publicNavigation, modules } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const websiteName = settings?.website_name || 'Jurnal Senja';
    const navigation = publicNavigation?.length
        ? publicNavigation
        : fallbackNavigation.filter((item) => !item.module || modules?.[item.module]);
    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="min-h-screen bg-[#f8f6f1] text-[#292929]">
            <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-[#292929] px-4 py-3 text-sm font-bold text-white focus:translate-y-0">
                Lewati ke konten
            </a>
            <header className="sticky top-0 z-50 border-b border-[#d9d4ca] bg-[#f8f6f1]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
                    <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${websiteName}, beranda`}>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#a34332] text-white">
                            <Feather className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="truncate font-serif text-lg font-semibold text-[#292929]">{websiteName}</span>
                    </Link>

                    <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
                        <NavigationItems items={navigation} />
                    </nav>

                    <button
                        type="button"
                        className="grid h-11 w-11 place-items-center rounded-lg border border-[#d9d4ca] text-[#514c45] hover:bg-[#f1ece3] lg:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                        aria-expanded={menuOpen}
                        aria-controls="blog-mobile-navigation"
                    >
                        {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
                    </button>
                </div>

                {menuOpen && (
                    <nav id="blog-mobile-navigation" aria-label="Navigasi mobile" className="border-t border-[#d9d4ca] bg-[#f8f6f1] px-4 py-3 lg:hidden">
                        <NavigationItems items={navigation} mobile onNavigate={closeMenu} />
                    </nav>
                )}
            </header>

            <div id="main-content">{children}</div>

            <footer className="border-t border-[#d9d4ca] bg-[#292929] text-[#f8f6f1]">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:px-6">
                    <div>
                        <p className="font-serif text-lg font-semibold">{websiteName}</p>
                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#d6d0c6]">{settings?.website_description}</p>
                    </div>
                    <nav aria-label="Navigasi footer" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                        {navigation.map((item) => (
                            <Link key={item.id} href={item.href} className="min-h-11 py-2 text-[#d6d0c6] hover:text-white">
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-[#b8b0a5] sm:flex-row sm:justify-between md:px-6">
                        <span>© {new Date().getFullYear()} {websiteName}</span>
                        <span>Contoh blog personal untuk demonstrasi CoreCMS.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
