const links = [
    { id: 1, text: 'Characters', url: '#' },
    { id: 2, text: 'Comics', url: '#' },
    { id: 3, text: 'Movies', url: '#' },
    { id: 4, text: 'TV', url: '#' },
    { id: 5, text: 'Games', url: '#' },
    { id: 6, text: 'Collectibles', url: '#' },
    { id: 7, text: 'Videos', url: '#' },
    { id: 8, text: 'Fans', url: '#' },
    { id: 9, text: 'News', url: '#' },
    { id: 10, text: 'Shop', url: '#' }
]

function Header() {
    return (
        <header>
            <div className="container header-content">

                <img
                    className="logo"
                    src="/img/dc-logo.png"
                    alt="DC Comics"
                />

                <nav>
                    <ul>
                        {links.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={link.url}
                                    className={link.text === 'Comics' ? 'active' : ''}
                                >
                                    {link.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>
        </header>
    )
}

export default Header