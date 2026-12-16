import { Link } from '@inertiajs/react';
import Layout from './Layout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../Components/UI/card';
import { ShieldCheck, Camera, HardDrive, Smartphone, Wrench, ArrowRight, Check } from 'lucide-react';

function formatPrice(value) {
    if (! value) return null;
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(Number(value));
}

function WhatsAppUrl(settings, packageName = null) {
    if (! settings?.whatsapp_number) return null;
    const message = packageName
        ? `Halo, saya ingin konsultasi mengenai paket ${packageName}. Bisa bantu rekomendasi yang sesuai kebutuhan saya?`
        : 'Halo, saya ingin konsultasi kebutuhan CCTV untuk lokasi saya.';
    return `https://wa.me/${settings.whatsapp_number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export default function Home({ packages, settings }) {
    return (
        <Layout settings={settings}>
            <main>
                <section className="overflow-hidden border-b border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50">
                    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
                        <div>
                            <Badge variant="success" className="mb-5 border-emerald-200 bg-white">Solusi CCTV untuk berbagai kebutuhan</Badge>
                            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 md:text-6xl">
                                Pengawasan lebih jelas, <span className="text-sky-700">keamanan lebih tertata.</span>
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                                Jelajahi paket CCTV untuk rumah dan bisnis, lengkap dengan perangkat dan pilihan instalasi yang dapat disesuaikan.
                            </p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Button asChild className="bg-sky-700 hover:bg-sky-800">
                                    <Link href="/paket-cctv">Lihat Paket CCTV <ArrowRight className="h-4 w-4" /></Link>
                                </Button>
                                {WhatsAppUrl(settings) && (
                                    <a href={WhatsAppUrl(settings)} target="_blank" rel="noreferrer">
                                        <Button variant="secondary" className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 sm:w-auto">Konsultasi Gratis</Button>
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-8 rounded-full bg-sky-200/40 blur-3xl"></div>
                            <Card className="relative overflow-hidden border-sky-200 bg-slate-950 text-white shadow-2xl shadow-sky-950/10">
                                <CardContent className="p-6 md:p-8">
                                    <div className="mb-6 flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Area Overview</span>
                                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Demo interface</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[1, 2, 3, 4].map((camera) => (
                                            <div key={camera} className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-slate-900">
                                                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,.10),transparent)]"></div>
                                                <Camera className="absolute bottom-3 right-3 h-5 w-5 text-slate-500" />
                                                <span className="absolute left-3 top-3 rounded bg-slate-950/70 px-2 py-1 text-[10px] font-semibold text-slate-300">CAM-{camera}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                <section className="border-b border-slate-200 bg-white">
                    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 md:grid-cols-4 md:px-6">
                        {[
                            [ShieldCheck, 'Keamanan Tertata', 'Konfigurasi sesuai kebutuhan'],
                            [Camera, 'Pilihan Kamera', 'Indoor dan outdoor'],
                            [HardDrive, 'Penyimpanan', 'Sesuaikan kapasitas'],
                            [Smartphone, 'Akses Mobile', 'Setup remote viewing'],
                        ].map(([Icon, title, description]) => (
                            <div key={title} className="border-slate-200 px-3 py-6 md:border-r md:px-5 md:last:border-r-0">
                                <Icon className="mb-3 h-5 w-5 text-sky-700" />
                                <p className="text-sm font-bold text-slate-900">{title}</p>
                                <p className="mt-1 text-xs text-slate-500">{description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Paket unggulan</p>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-950">Pilihan CCTV yang mudah diperbandingkan</h2>
                        </div>
                        <Link href="/paket-cctv" className="hidden text-sm font-semibold text-sky-700 hover:text-sky-900 sm:block">Lihat semua paket</Link>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {packages.map((packageItem) => (
                            <Card key={packageItem.id} className="overflow-hidden border-slate-200 transition-shadow hover:shadow-xl hover:shadow-slate-200/60">
                                <CardHeader className="pb-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <Badge variant="secondary">{packageItem.category}</Badge>
                                        {packageItem.featured && <Badge variant="success">Unggulan</Badge>}
                                    </div>
                                    <CardTitle className="text-xl">{packageItem.name}</CardTitle>
                                    <CardDescription className="min-h-12 leading-6">{packageItem.tagline}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-2 border-y border-slate-100 py-4 text-sm">
                                        {packageItem.camera_count && <p className="flex items-center gap-2 text-slate-600"><Camera className="h-4 w-4 text-sky-700" /> {packageItem.camera_count} kamera</p>}
                                        {packageItem.recorder_type && <p className="flex items-center gap-2 text-slate-600"><HardDrive className="h-4 w-4 text-sky-700" /> {packageItem.recorder_type}</p>}
                                        {packageItem.remote_view_included && <p className="flex items-center gap-2 text-slate-600"><Smartphone className="h-4 w-4 text-sky-700" /> Remote viewing</p>}
                                    </div>
                                    <div className="mt-5">
                                        {packageItem.promotional_price ? (
                                            <div>
                                                <p className="text-xs text-slate-400 line-through">{formatPrice(packageItem.base_price)}</p>
                                                <p className="mt-1 text-xl font-bold text-slate-950">{formatPrice(packageItem.promotional_price)}</p>
                                            </div>
                                        ) : packageItem.base_price ? (
                                            <p className="text-xl font-bold text-slate-950">{formatPrice(packageItem.base_price)}</p>
                                        ) : (
                                            <p className="text-sm font-semibold text-slate-700">Hubungi untuk penawaran</p>
                                        )}
                                    </div>
                                    <Button asChild variant="secondary" className="mt-5 w-full">
                                        <Link href={`/paket-cctv/${packageItem.slug}`}>Lihat detail <ArrowRight className="h-4 w-4" /></Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className="bg-sky-950 text-white">
                    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-300">Konsultasi kebutuhan</p>
                            <h2 className="mt-2 text-3xl font-bold">Belum yakin paket mana yang tepat?</h2>
                            <p className="mt-2 text-sm text-sky-100/70">Diskusikan jumlah titik kamera, tipe ruang, dan kebutuhan penyimpanan.</p>
                        </div>
                        {WhatsAppUrl(settings) && (
                            <a href={WhatsAppUrl(settings)} target="_blank" rel="noreferrer">
                                <Button className="bg-emerald-500 text-emerald-950 hover:bg-emerald-400">Chat WhatsApp</Button>
                            </a>
                        )}
                    </div>
                </section>
            </main>
        </Layout>
    );
}
