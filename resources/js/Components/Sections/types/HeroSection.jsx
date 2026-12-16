export default function HeroSection({ data, media }) {
    return (
        <section className="public-section public-hero">
            {media && <img className="public-section-image" src={media.url} alt={media.alt} />}
            <h2>{data.title}</h2>
            {data.description && <p>{data.description}</p>}
            {data.buttonText && data.buttonUrl && <a className="primary-link" href={data.buttonUrl}>{data.buttonText}</a>}
        </section>
    );
}
