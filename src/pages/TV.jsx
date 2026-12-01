function TV() {
    const series = [
        { id: 1, title: 'Arrow', image: '/img/arrow-tv.jpg' },
        { id: 2, title: 'The Flash', image: '/img/flash-tv.jpg' },
        { id: 3, title: 'Gotham', image: '/img/gotham-tv.jpg' },
        { id: 4, title: 'Supergirl', image: '/img/supergirl-tv.jpg' },
        { id: 5, title: 'Titans', image: '/img/titans-tv.jpg' },
        { id: 6, title: 'Peacemaker', image: '/img/peacemaker-tv.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">TV SERIES</h2>

                <div className="comics-grid movies-grid">
                    {series.map((serie) => (
                        <div className="card" key={serie.id}>
                            <div className="movie-image">
                                <img src={serie.image} alt={serie.title} />
                            </div>
                            <h3>{serie.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default TV