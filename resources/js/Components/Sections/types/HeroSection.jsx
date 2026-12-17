import { sanitizeRichTextHref } from '../../../lib/richText';

export default function HeroSection({ data, media }) {
    const buttonUrl = sanitizeRichTextHref(data.buttonUrl);

    return (
        <section className="public-section public-hero">
            {media && <img className="public-section-image" src={media.url} alt={media.alt} />}
            <h2>{data.title}</h2>
            {data.description && <p>{data.description}</p>}
            {data.buttonText && buttonUrl && <a className="primary-link" href={buttonUrl}>{data.buttonText}</a>}
        </section>
    );
}
