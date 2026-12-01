function Movies() {
    const movies = [
        { id: 1, title: 'The Batman', image: '/img/the-batman.jpg' },
        { id: 2, title: 'Man of Steel', image: '/img/man-of-steel.jpg' },
        { id: 3, title: 'Wonder Woman', image: '/img/wonder-woman-movie.jpg' },
        { id: 4, title: 'The Flash', image: '/img/the-flash.jpg' },
        { id: 5, title: 'Aquaman', image: '/img/aquaman-movie.jpg' },
        { id: 6, title: 'Justice League', image: '/img/justice-league.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">MOVIES</h2>

                <div className="comics-grid movies-grid">
                    {movies.map((movie) => (
                        <div className="card" key={movie.id}>
                            <div className="movie-image">
                                <img src={movie.image} alt={movie.title} />
                            </div>
                            <h3>{movie.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Movies