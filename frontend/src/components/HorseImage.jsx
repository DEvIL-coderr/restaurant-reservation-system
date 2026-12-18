import "./HorseImage.css";

function HorseImage() {
    return (
        <section className="horse-image-section" aria-label="Horse image">
            <div className="horse-image-card">
                <img
                    className="horse-image"
                    src="https://commons.wikimedia.org/wiki/Special:FilePath/Horse_running.jpg"
                    alt="A horse running"
                    loading="lazy"
                />
                <div className="horse-image-caption">
                    <h2>Beautiful Horse</h2>
                    <p>A glimpse of strength, freedom and elegance.</p>
                </div>
            </div>
            <small className="horse-image-credit">
                Image: Horse running — Wikimedia Commons (CC0)
            </small>
        </section>
    );
}

export default HorseImage;
