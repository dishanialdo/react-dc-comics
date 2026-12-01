function Characters() {
    const characters = [
        { id: 1, name: 'Batman', image: '/img/Batman.jpg' },
        { id: 2, name: 'Superman', image: '/img/Superman.jpg' },
        { id: 3, name: 'Wonder Woman', image: '/img/Wonder Woman.jpg' },
        { id: 4, name: 'Flash', image: '/img/Flash.jpg' },
        { id: 5, name: 'Aquaman', image: '/img/Aquaman.jpg' },
        { id: 6, name: 'Green Lantern', image: '/img/Green Lantern.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">CHARACTERS</h2>

                <div className="comics-grid characters-grid">
                    {characters.map((character) => (
                        <div className="card" key={character.id}>
                            <div className="character-image">
                                <img
                                    src={character.image}
                                    alt={character.name}
                                />
                            </div>
                            <h3>{character.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Characters