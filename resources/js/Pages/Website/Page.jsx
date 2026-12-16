import { sectionRegistry } from '../../Components/Sections/sectionRegistry';
import RichTextContent from '../../Components/RichTextContent';

export default function Page({ page, preview }) {
    return (
        <main className="website-page">
            {preview && <div className="preview-banner">Draft preview</div>}
            <article>
                <h1>{page.title}</h1>
                {page.excerpt && <p className="lead">{page.excerpt}</p>}
                {page.content && <RichTextContent content={page.content} className="page-content rich-text-content" />}
                {(!page.content) && <p>No content has been added to this page yet.</p>}
                {(page.sections || []).filter((section) => section.enabled).map((section) => {
                    const Renderer = sectionRegistry[section.type];
                    return Renderer
                        ? <Renderer key={section.id} data={section.data} settings={section.settings} />
                        : null;
                })}
            </article>
        </main>
    );
}
