import { Link } from '@inertiajs/react';
import Layout from './Layout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { Camera, HardDrive, ArrowRight } from 'lucide-react';

function formatPrice(value) {
    if (! value) return null;
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value));
}

export default function Packages({ packages, settings }) {
    return (
        <Layout settings={settings}>
            <main className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20">
                <div className="max-w-3xl">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Katalog paket</p>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-950">Paket CCTV</h1>
                    <p className="mt-4 text-lg leading-8 text-slate-600">Bandingkan jumlah kamera, perangkat, penyimpanan, dan fitur instalasi sebelum konsultasi.</p>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {packages.map((packageItem) => (
                        <Card key={packageItem.id} className="overflow-hidden">
                            <CardHeader>
                                <div className="mb-3 flex items-center justify-between">
                                    <Badge variant="secondary">{packageItem.category}</Badge>
                                    {packageItem.featured && <Badge variant="success">Unggulan</Badge>}
                                </div>
                                <CardTitle>{packageItem.name}</CardTitle>
                                <CardDescription>{packageItem.tagline}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2 border-y border-slate-100 py-4 text-sm text-slate-600">
                                    <p className="flex items-center gap-2"><Camera className="h-4 w-4 text-sky-700" /> {packageItem.camera_count || 'Jumlah'} kamera</p>
                                    <p className="flex items-center gap-2"><HardDrive className="h-4 w-4 text-sky-700" /> {packageItem.storage || 'Penyimpanan dapat dikonsultasikan'}</p>
                                </div>
                                <p className="mt-5 text-xl font-bold">
                                    {packageItem.promotional_price ? formatPrice(packageItem.promotional_price)
                                        : packageItem.base_price ? formatPrice(packageItem.base_price)
                                            : 'Hubungi untuk penawaran'}
                                </p>
                                <Button asChild variant="secondary" className="mt-5 w-full">
                                    <Link href={`/paket-cctv/${packageItem.slug}`}>Lihat detail <ArrowRight className="h-4 w-4" /></Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </main>
        </Layout>
    );
}
