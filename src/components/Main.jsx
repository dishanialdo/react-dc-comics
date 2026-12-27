import comics from '../data/comics'

const FALLBACK_COVER = '/img/comics/cover-fallback.svg'

function Main() {
    const handleImageError = (event) => {
        if (event.currentTarget.dataset.fallbackApplied) return
        event.currentTarget.dataset.fallbackApplied = 'true'
        event.currentTarget.src = FALLBACK_COVER
    }

    return (
        <main>
            <div className="container">
                <h2 className="current-series">CURRENT SERIES</h2>

                <div className="comics-grid">
                    {comics.map((comic) => (
                        <div className="card" key={comic.id}>
                            <img
                                src={comic.thumb || FALLBACK_COVER}
                                alt={comic.title}
                                onError={handleImageError}
                            />
                            <h3>{comic.series}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Main