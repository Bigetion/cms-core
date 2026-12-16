export default function FeatureGridSection({ data }) {
    return (
        <section className="public-section">
            {data.heading && <h2>{data.heading}</h2>}
            <div className="public-feature-grid">
                {(data.items || []).map((item, index) => (
                    <article key={`${item.title}-${index}`}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
