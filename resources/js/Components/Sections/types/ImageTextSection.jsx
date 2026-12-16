export default function ImageTextSection({ data, media }) {
    return (
        <section className={`public-section public-image-text ${data.reverse ? 'reverse' : ''}`}>
            {media && <img className="public-section-image" src={media.url} alt={media.alt} />}
            <div>
                {data.heading && <h2>{data.heading}</h2>}
                {data.content && <p>{data.content}</p>}
            </div>
        </section>
    );
}
