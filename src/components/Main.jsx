import comics from '../data/comics'

function Main() {
    return (
        <main>
            <h2>Current Series</h2>

            <div className="cards">
                {comics.map((comic) => (
                    <div className="card" key={comic.id}>
                        <h3>{comic.title}</h3>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Main