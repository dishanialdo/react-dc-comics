function Collectibles() {
    const collectibles = [
        { id: 1, name: 'Batman', image: '/img/batman-figure.jpg' },
        { id: 2, name: 'Superman', image: '/img/superman-figure.jpg' },
        { id: 3, name: 'Joker', image: '/img/joker-figure.jpg' },
        { id: 4, name: 'Harley Quinn', image: '/img/harley-quinn-figure.jpg' },
        { id: 5, name: 'Wonder Woman', image: '/img/wonder-woman-figure.jpg' },
        { id: 6, name: 'Deathstroke', image: '/img/deathstroke-figure.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">COLLECTIBLES</h2>

                <div className="comics-grid movies-grid">
                    {collectibles.map((item) => (
                        <div className="card" key={item.id}>
                            <div className="movie-image">
                                <img src={item.image} alt={item.name} />
                            </div>
                            <h3>{item.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Collectibles