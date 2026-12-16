import RichTextContent from '../../RichTextContent';

export default function RichTextSection({ data }) {
    return (
        <section className="public-section">
            {data.heading && <h2>{data.heading}</h2>}
            {data.content && <RichTextContent content={data.content} className="page-content rich-text-content" />}
        </section>
    );
}
