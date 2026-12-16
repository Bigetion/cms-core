import { lazy, Suspense } from 'react';

const RichTextEditorImplementation = lazy(() => import('./rich-text-editor'));

export default function RichTextEditor(props) {
    return (
        <Suspense fallback={<div className="rich-text-editor-loading" role="status">Loading editor…</div>}>
            <RichTextEditorImplementation {...props} />
        </Suspense>
    );
}
