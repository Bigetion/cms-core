import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Input } from '../../../Components/UI/input';
import { Textarea } from '../../../Components/UI/textarea';
import { Label } from '../../../Components/UI/label';
import { Button } from '../../../Components/UI/button';
import { Checkbox } from '../../../Components/UI/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../Components/UI/select';
import { Save, Globe2 } from 'lucide-react';

function settingBoolean(value, defaultValue = true) {
    if (value === undefined || value === null) return defaultValue;

    return value === true || value === 1 || value === '1' || value === 'true';
}

function selectedHomepage(settings, homepages, modules) {
    const configuredSlug = settings?.homepage_slug;
    const hasConfiguredPage = homepages.some((page) => page.slug === configuredSlug);

    if (configuredSlug && (hasConfiguredPage || (configuredSlug === 'home' && modules?.cctv))) {
        return configuredSlug;
    }

    return modules?.cctv ? 'home' : homepages[0]?.slug || '';
}

export default function Index({ settings, homepages = [], modules = {} }) {
    const homePage = homepages.find((page) => page.slug === 'home');
    const form = useForm({
        website_name: settings?.website_name || '',
        website_description: settings?.website_description || '',
        contact_email: settings?.contact_email || '',
        contact_phone: settings?.contact_phone || '',
        address: settings?.address || '',
        whatsapp_number: settings?.whatsapp_number || '',
        homepage_slug: selectedHomepage(settings, homepages, modules),
        search_engine_indexing: settingBoolean(settings?.search_engine_indexing),
        brand_primary: settings?.brand_primary || '#1E40AF',
        brand_accent: settings?.brand_accent || '#D97706',
    });

    function submit(event) {
        event.preventDefault();
        form.post('/admin/settings');
    }

    return (
        <AdminLayout title="Website Settings">
            <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">Configuration</p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-950">Website Settings</h1>
                <p className="mt-1 text-sm text-slate-500">Manage identity, contact details, and public appearance.</p>
            </div>
            <form onSubmit={submit}>
                <Card className="max-w-4xl">
                    <CardHeader className="border-b border-slate-100">
                        <div className="flex items-center gap-3">
                            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700"><Globe2 className="h-4 w-4" /></span>
                            <div>
                                <CardTitle>General information</CardTitle>
                                <CardDescription>These values are used across the public website.</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="grid gap-5 md:grid-cols-2">
                            {Object.entries({
                                website_name: 'Website name',
                                website_description: 'Website description',
                                contact_email: 'Contact email',
                                contact_phone: 'Contact phone',
                                address: 'Address',
                                whatsapp_number: 'WhatsApp number',
                                brand_primary: 'Primary brand color',
                                brand_accent: 'Accent brand color',
                            }).map(([key, label]) => (
                                <div key={key} className={`space-y-2 ${key === 'website_description' || key === 'address' ? 'md:col-span-2' : ''}`}>
                                    <Label htmlFor={key}>{label}</Label>
                                    {key === 'website_description' || key === 'address'
                                        ? <Textarea id={key} value={form.data[key]} onChange={(event) => form.setData(key, event.target.value)} />
                                        : <Input id={key} type={key.includes('email') ? 'email' : key.includes('brand') ? 'color' : 'text'} value={form.data[key]} onChange={(event) => form.setData(key, event.target.value)} />}
                                    {form.errors[key] && <p className="text-sm text-red-600">{form.errors[key]}</p>}
                                </div>
                            ))}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="homepage_slug">Homepage</Label>
                                <Select value={form.data.homepage_slug || 'none'} onValueChange={(value) => form.setData('homepage_slug', value === 'none' ? '' : value)}>
                                    <SelectTrigger id="homepage_slug"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {modules.cctv && <SelectItem value="home">{homePage?.title || 'Built-in CCTV landing page'}</SelectItem>}
                                        {homepages.filter((page) => !modules.cctv || page.slug !== 'home').map((page) => (
                                            <SelectItem key={page.slug} value={page.slug}>{page.title}</SelectItem>
                                        ))}
                                        {!modules.cctv && homepages.length === 0 && <SelectItem value="none" disabled>No published pages available</SelectItem>}
                                    </SelectContent>
                                </Select>
                                <p className="text-xs text-slate-500">Choose a published page, or keep the built-in CCTV homepage.</p>
                                {form.errors.homepage_slug && <p className="text-sm text-red-600">{form.errors.homepage_slug}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="search_engine_indexing" className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4">
                                    <Checkbox
                                        id="search_engine_indexing"
                                        checked={form.data.search_engine_indexing}
                                        onCheckedChange={(checked) => form.setData('search_engine_indexing', checked === true)}
                                    />
                                    <span>
                                        <span className="block text-sm font-medium text-slate-900">Allow search engine crawling</span>
                                        <span className="mt-1 block text-xs text-slate-500">Controls robots.txt and sitemap responses. Disable this for private or staging sites.</span>
                                    </span>
                                </label>
                                {form.errors.search_engine_indexing && <p className="mt-2 text-sm text-red-600">{form.errors.search_engine_indexing}</p>}
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
                            <Button type="submit" disabled={form.processing}><Save className="h-4 w-4" /> Save settings</Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </AdminLayout>
    );
}
