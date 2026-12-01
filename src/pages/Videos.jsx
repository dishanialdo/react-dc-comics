function Videos() {
    const videos = [
        { id: 1, title: 'The Batman', image: '/img/batman-trailer.jpg' },
        { id: 2, title: 'Man of Steel', image: '/img/superman-trailer.jpg' },
        { id: 3, title: 'Wonder Woman', image: '/img/wonder-woman-trailer.jpg' },
        { id: 4, title: 'The Flash', image: '/img/flash-trailer.jpg' },
        { id: 5, title: 'Aquaman', image: '/img/aquaman-trailer.jpg' },
        { id: 6, title: 'Justice League', image: '/img/justice-league-trailer.jpg' }
    ]

    return (
        <main>
            <div className="container">
                <h2 className="current-series">VIDEOS</h2>

                <div className="videos-grid">
                    {videos.map((video) => (
                        <div className="video-card" key={video.id}>
                            <a
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.title + ' official trailer')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="video-image">
                                    <img src={video.image} alt={video.title} />
                                    <span className="play-button">▶</span>
                                </div>
                                <h3>{video.title} - Trailer</h3>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Videos