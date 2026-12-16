import Layout from './Layout';
import { Badge } from '../../../Components/UI/badge';
import { Button } from '../../../Components/UI/button';
import { Card, CardContent } from '../../../Components/UI/card';
import { Camera, HardDrive, Smartphone, Wrench, Check } from 'lucide-react';

function formatPrice(value) {
    if (! value) return null;
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value));
}

export default function PackageDetail({ package: packageItem, settings }) {
    const whatsapp = settings?.whatsapp_number;
    const message = whatsapp
        ? `Halo, saya ingin konsultasi mengenai paket ${packageItem.name}. Bisa dibantu rekomendasinya?`
        : null;
    const whatsappUrl = whatsapp
        ? `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
        : null;

    return (
        <Layout settings={settings}>
            <main className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
                <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
                    <div>
                        <Badge variant="secondary" className="mb-4">{packageItem.category}</Badge>
                        <h1 className="text-4xl font-bold tracking-tight text-slate-950">{packageItem.name}</h1>
                        <p className="mt-3 text-lg text-slate-600">{packageItem.tagline}</p>
                        <p className="mt-6 max-w-3xl leading-7 text-slate-600">{packageItem.description}</p>

                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            {[
                                [Camera, 'Jumlah kamera', packageItem.camera_count ? `${packageItem.camera_count} unit` : 'Disesuaikan'],
                                [Camera, 'Tipe kamera', packageItem.camera_type || 'Disesuaikan'],
                                [HardDrive, 'Recorder', packageItem.recorder_type || 'Disesuaikan'],
                                [HardDrive, 'Penyimpanan', packageItem.storage || 'Disesuaikan'],
                            ].map(([Icon, label, value]) => (
                                <Card key={label}>
                                    <CardContent className="flex items-center gap-4 p-5">
                                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky-50 text-sky-700"><Icon className="h-4 w-4" /></span>
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                                            <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <Card className="mt-6">
                            <CardContent className="p-6">
                                <h2 className="text-lg font-bold">Termasuk dalam paket</h2>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                    {(packageItem.inclusions || []).map((item) => (
                                        <p key={item} className="flex items-start gap-2 text-sm text-slate-600">
                                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"><Check className="h-3 w-3" /></span>
                                            {item}
                                        </p>
                                    ))}
                                </div>
                                {packageItem.installation_included && (
                                    <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-700"><Wrench className="h-4 w-4 text-sky-700" /> Instalasi termasuk</p>
                                )}
                                {packageItem.remote_view_included && (
                                    <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700"><Smartphone className="h-4 w-4 text-sky-700" /> Setup remote viewing termasuk</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <aside>
                        <Card className="sticky top-24">
                            <CardContent className="p-6">
                                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Estimasi harga</p>
                                {packageItem.promotional_price ? (
                                    <div className="mt-3">
                                        <p className="text-sm text-slate-400 line-through">{formatPrice(packageItem.base_price)}</p>
                                        <p className="mt-1 text-3xl font-bold text-slate-950">{formatPrice(packageItem.promotional_price)}</p>
                                    </div>
                                ) : packageItem.base_price ? (
                                    <p className="mt-3 text-3xl font-bold text-slate-950">{formatPrice(packageItem.base_price)}</p>
                                ) : (
                                    <p className="mt-3 text-xl font-bold text-slate-950">Hubungi untuk penawaran</p>
                                )}
                                {whatsappUrl ? (
                                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 block">
                                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Konsultasi WhatsApp</Button>
                                    </a>
                                ) : (
                                    <Button disabled className="mt-6 w-full">WhatsApp belum dikonfigurasi</Button>
                                )}
                                <p className="mt-3 text-center text-xs leading-5 text-slate-400">Klik WhatsApp akan membuka aplikasi pesan, tanpa menyimpan pesanan.</p>
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </main>
        </Layout>
    );
}
