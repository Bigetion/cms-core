import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    LayoutDashboard,
    Files,
    Image,
    Network,
    Settings,
    Users,
    LogOut,
    Menu,
    ChevronDown,
    PackageSearch,
    Newspaper,
    Tags,
    MessageSquareText,
    Inbox,
    Layers3,
    ShieldCheck,
    History,
    UserRound,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '../Components/UI/avatar';
import { Button } from '../Components/UI/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../Components/UI/dropdown-menu';

export default function AdminLayout({ children, title = 'Dashboard' }) {
    const page = usePage();
    const { auth, app, flash, modules } = page.props;
    const url = page.url;
    const user = auth?.user;
    const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        { label: 'Dashboard', href: '/admin', exact: true, permission: 'dashboard.view', icon: LayoutDashboard },
        { label: 'Pages', href: '/admin/pages', permission: 'pages.view', icon: Files },
        { label: 'Posts', href: '/admin/posts', permission: 'posts.view', module: 'posts', icon: Newspaper },
        { label: 'Post categories', href: '/admin/post-categories', permission: 'posts.categories.manage', module: 'posts', icon: Files },
        { label: 'Post tags', href: '/admin/tags', permission: 'posts.tags.manage', module: 'posts', icon: Tags },
        { label: 'Comments', href: '/admin/comments', permission: 'comments.manage', module: 'posts', icon: MessageSquareText },
        { label: 'Contact inbox', href: '/admin/contact-submissions', permission: 'contacts.manage', icon: Inbox },
        { label: 'Website content', href: '/admin/site-content', permission: 'site-content.manage', module: 'site_content', icon: Layers3 },
        { label: 'Media Library', href: '/admin/media', permission: 'media.manage', icon: Image },
        { label: 'Navigation Menus', href: '/admin/menus', permission: 'menus.manage', icon: Network },
        { label: 'Website Settings', href: '/admin/settings', permission: 'settings.manage', icon: Settings },
        { label: 'Activity Log', href: '/admin/activity-logs', permission: 'activity.view', icon: History },
        { label: 'CCTV Packages', href: '/admin/cctv-packages', permission: 'cctv.packages.manage', module: 'cctv', icon: PackageSearch },
        { label: 'Users', href: '/admin/users', permission: 'users.manage', icon: Users },
        { label: 'Roles & Permissions', href: '/admin/roles', permission: 'users.manage', icon: ShieldCheck },
    ];

    function isActive(item) {
        return item.exact ? url === item.href : url.startsWith(item.href);
    }

    function canSee(item) {
        if (item.module && modules?.[item.module] === false) return false;
        if (user?.role?.slug === 'super-admin') return true;
        return user?.role?.permissions?.some((permission) => permission.slug === item.permission);
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-950">
            {menuOpen && (
                <button
                    className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMenuOpen(false)}
                />
            )}
            <aside className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-slate-800 bg-slate-950 text-slate-100 transition-transform duration-200 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-800 px-5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-950/30">C</span>
                    <Link href="/admin" className="text-[15px] font-semibold tracking-tight text-white">{app?.name || 'CoreCMS'}</Link>
                </div>
                <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-5">
                    <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Workspace</p>
                    {navItems.filter(canSee).map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                                    active
                                        ? 'bg-white text-slate-950 shadow-sm'
                                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                                }`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <Icon className={`h-4 w-4 ${active ? 'text-blue-700' : 'text-slate-500 group-hover:text-slate-300'}`} strokeWidth={1.8} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="mt-auto shrink-0 border-t border-slate-800 p-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button type="button" variant="ghost" className="h-auto w-full justify-start gap-3 px-2 py-2 text-left text-slate-100 hover:bg-slate-900 hover:text-white">
                                <Avatar>
                                    <AvatarFallback className="bg-slate-800 text-slate-100">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</AvatarFallback>
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
                                    <p className="truncate text-xs text-slate-500">{user?.role?.name || 'User'}</p>
                                </div>
                                <ChevronDown className="h-4 w-4 text-slate-500" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-56">
                            <DropdownMenuItem asChild>
                                <Link href="/admin/profile">
                                    <UserRound className="mr-2 h-4 w-4" />
                                    Account settings
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onSelect={() => router.post('/logout')}>
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </aside>
            <div className="lg:pl-[248px]">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-8">
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" size="icon" className="lg:hidden" type="button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}>
                            <Menu className="h-4 w-4" />
                        </Button>
                        <div>
                            <p className="text-sm font-semibold text-slate-950">{title}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" type="button" onClick={() => router.post('/logout')}>
                            <LogOut className="h-4 w-4" />
                            Sign out
                        </Button>
                    </div>
                </header>
                <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">
                    {flash?.success && (
                        <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                            {flash.success}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}
