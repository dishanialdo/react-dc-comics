const links = [
    { id: 1, text: 'Characters', url: '#' },
    { id: 2, text: 'Comics', url: '#' },
    { id: 3, text: 'Movies', url: '#' },
    { id: 4, text: 'TV', url: '#' },
    { id: 5, text: 'Games', url: '#' },
    { id: 6, text: 'News', url: '#' }
]

function Footer() {
    return (
        <footer>
            <h3>DC COMICS</h3>

            <ul>
                {links.map((link) => (
                    <li key={link.id}>
                        <a href={link.url}>{link.text}</a>
                    </li>
                ))}
            </ul>
        </footer>
    )
}

export default Footer