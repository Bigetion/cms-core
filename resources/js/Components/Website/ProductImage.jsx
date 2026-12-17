import { useState } from 'react';
import { Droplets } from 'lucide-react';

export default function ProductImage({ product, className = '' }) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <div className={`relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100 ${className}`}>
            {product.image_url && !imageFailed ? (
                <img
                    src={product.image_url}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-5"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-blue-800">
                    <span className="grid h-20 w-20 place-items-center rounded-[2rem] border border-blue-200 bg-white/80 shadow-sm">
                        <Droplets aria-hidden="true" className="h-9 w-9" strokeWidth={1.5} />
                    </span>
                    <span className="mt-3 text-xs font-bold uppercase tracking-[0.18em]">{product.category}</span>
                    <span className="mt-1 text-2xl font-extrabold tracking-tight">{product.size}</span>
                </div>
            )}
        </div>
    );
}
