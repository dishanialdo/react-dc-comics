function Games() {
    const games = [
        { id: 1, title: 'Batman: Arkham Knight', image: '/img/arkham-knight.jpg' },
        { id: 2, title: 'Injustice 2', image: '/img/injustice-2.jpg' },
        { id: 3, title: 'Gotham Knights', image: '/img/gotham-knights.jpg' },
        { id: 4, title: 'Suicide Squad', image: '/img/suicide-squad-game.jpg' },
        { id: 5, title: 'LEGO DC Super-Villains', image: '/img/lego-dc.jpg' },
        { id: 6, title: 'Batman: Arkham City', image: '/img/arkham-city.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">GAMES</h2>

                <div className="comics-grid movies-grid">
                    {games.map((game) => (
                        <div className="card" key={game.id}>
                            <div className="movie-image">
                                <img src={game.image} alt={game.title} />
                            </div>
                            <h3>{game.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Games