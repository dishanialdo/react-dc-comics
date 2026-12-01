import comics from '../data/comics'

function Main() {
    return (
        <main>
            <div className="container">
                <h2 className="current-series">CURRENT SERIES</h2>

                <div className="comics-grid">
                    {comics.map((comic) => (
                        <div className="card" key={comic.id}>
                            <img src={comic.thumb} alt={comic.title} />
                            <h3>{comic.series}</h3>
                        </div>
                    ))}
                </div>

                <button className="load-more">LOAD MORE</button>
            </div>
        </main>
    )
}

export default Main