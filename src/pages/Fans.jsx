function Fans() {
    const fans = [
        { id: 1, title: 'Cosplay', image: '/img/dc-cosplay.jpg' },
        { id: 2, title: 'Fan Art', image: '/img/dc-fan-art.jpg' },
        { id: 3, title: 'Events', image: '/img/dc-events.jpg' },
        { id: 4, title: 'Community', image: '/img/dc-community.jpg' },
        { id: 5, title: 'Collections', image: '/img/dc-collections.jpg' },
        { id: 6, title: 'Wallpapers', image: '/img/dc-wallpapers.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">FANS</h2>

                <div className="comics-grid characters-grid">
                    {fans.map((fan) => (
                        <div className="card" key={fan.id}>
                            <div className="character-image">
                                <img src={fan.image} alt={fan.title} />
                            </div>
                            <h3>{fan.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Fans