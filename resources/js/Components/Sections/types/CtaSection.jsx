export default function CtaSection({ data }) {
    return (
        <section className="public-section public-cta">
            <h2>{data.title}</h2>
            {data.description && <p>{data.description}</p>}
            {data.buttonText && data.buttonUrl && <a className="primary-link" href={data.buttonUrl}>{data.buttonText}</a>}
        </section>
    );
}
