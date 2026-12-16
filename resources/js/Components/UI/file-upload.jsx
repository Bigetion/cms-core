import { useEffect, useRef } from 'react';
import { FileUp } from 'lucide-react';
import { cn } from '../../lib/utils';

function FileUpload({
    id,
    accept,
    file,
    onChange,
    disabled = false,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedBy,
}) {
    const inputRef = useRef(null);

    useEffect(() => {
        if (!file && inputRef.current) {
            inputRef.current.value = '';
        }
    }, [file]);

    return (
        <div>
            <input
                ref={inputRef}
                id={id}
                type="file"
                accept={accept}
                disabled={disabled}
                aria-invalid={ariaInvalid}
                aria-describedby={ariaDescribedBy}
                className="peer sr-only"
                onChange={onChange}
            />
            <label
                htmlFor={id}
                className={cn(
                    'flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/60 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2',
                    disabled && 'pointer-events-none opacity-50',
                    ariaInvalid && 'border-red-400 bg-red-50/50',
                )}
            >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-blue-700 shadow-sm ring-1 ring-slate-200">
                    <FileUp aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="mt-3 text-sm font-semibold text-slate-800">
                    {file?.name || 'Choose a file'}
                </span>
                <span className="mt-1 text-xs text-slate-500">Browse from your device</span>
            </label>
        </div>
    );
}

export { FileUpload };
