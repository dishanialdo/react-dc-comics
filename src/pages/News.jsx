function News() {
    const news = [
        {
            id: 1,
            title: 'Superman',
            image: '/img/news-superman.jpg',
            description: 'Discover the world of the Man of Steel.'
        },
        {
            id: 2,
            title: 'The Batman',
            image: '/img/news-batman.jpg',
            description: 'Explore the dark world of Gotham City.'
        },
        {
            id: 3,
            title: 'Justice League',
            image: '/img/news-justice-league.jpg',
            description: 'Discover the greatest heroes of the DC Universe.'
        },
        {
            id: 4,
            title: 'Supergirl',
            image: '/img/news-supergirl.jpg',
            description: 'Explore the adventures of Supergirl.'
        },
        {
            id: 5,
            title: 'Green Lantern',
            image: '/img/news-green-lantern.jpg',
            description: 'Discover the power of the Green Lantern Corps.'
        },
        {
            id: 6,
            title: 'DC Comics',
            image: '/img/news-comics.jpg',
            description: 'Explore the incredible universe of DC Comics.'
        }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">NEWS</h2>

                <div className="videos-grid">
                    {news.map((article) => (
                        <div className="news-card" key={article.id}>
                            <div className="video-image">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                />
                            </div>

                            <h3>{article.title}</h3>
                            <p>{article.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default News