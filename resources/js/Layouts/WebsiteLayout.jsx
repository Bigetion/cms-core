import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '../Components/UI/button';

function NavigationLink({ item, mobile = false, child = false, footer = false, onNavigate }) {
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

export default function WebsiteLayout({ children, settings }) {
    const { app, publicNavigation = [] } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const websiteName = settings?.website_name || app?.name || 'CoreCMS';
    const navigation = Array.isArray(publicNavigation) ? publicNavigation : [];
    const footerNavigation = navigation.flatMap((item) => [item, ...(item.children || [])]);
    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-950">
            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
                    <Link href="/" className="flex min-w-0 items-center gap-3 font-semibold tracking-tight text-slate-950">
                        {settings?.brand_logo_url ? (
                            <img src={settings.brand_logo_url} alt="" className="h-9 w-auto max-w-32 object-contain" />
                        ) : (
                            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white">
                                {websiteName.trim().charAt(0).toUpperCase()}
                            </span>
                        )}
                        <span className="truncate">{websiteName}</span>
                    </Link>

                    {navigation.length > 0 && (
                        <>
                            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
                                <NavigationItems items={navigation} />
                            </nav>
                            <Button
                                type="button"
                                variant="secondary"
                                size="icon"
                                className="h-10 w-10 md:hidden"
                                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                                aria-expanded={menuOpen}
                                aria-controls="website-mobile-navigation"
                                onClick={() => setMenuOpen((open) => !open)}
                            >
                                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </Button>
                        </>
                    )}
                </div>

                {menuOpen && navigation.length > 0 && (
                    <nav id="website-mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
                        <NavigationItems items={navigation} mobile onNavigate={closeMenu} />
                    </nav>
                )}
            </header>

            {children}

            <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1fr_auto] md:px-6">
                    <div>
                        <p className="text-base font-semibold text-white">{websiteName}</p>
                        {settings?.website_description && (
                            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{settings.website_description}</p>
                        )}
                    </div>
                    {footerNavigation.length > 0 && (
                        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                            {footerNavigation.map((item) => (
                                <NavigationLink key={item.id} item={item} footer />
                            ))}
                        </nav>
                    )}
                </div>
            </footer>
        </div>
    );
}
