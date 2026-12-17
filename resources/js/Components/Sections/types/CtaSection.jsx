import { sanitizeRichTextHref } from '../../../lib/richText';

export default function CtaSection({ data }) {
    const buttonUrl = sanitizeRichTextHref(data.buttonUrl);

    return (
        <section className="public-section public-cta">
            <h2>{data.title}</h2>
            {data.description && <p>{data.description}</p>}
            {data.buttonText && buttonUrl && <a className="primary-link" href={buttonUrl}>{data.buttonText}</a>}
        </section>
    );
}
