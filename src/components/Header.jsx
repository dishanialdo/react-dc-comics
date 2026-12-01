import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const links = [
    { id: 1, text: 'Characters', url: '/characters' },
    { id: 2, text: 'Comics', url: '/comics' },
    { id: 3, text: 'Movies', url: '/movies' },
    { id: 4, text: 'TV', url: '/tv' },
    { id: 5, text: 'Games', url: '/games' },
    { id: 6, text: 'Collectibles', url: '/collectibles' },
    { id: 7, text: 'Videos', url: '/videos' },
    { id: 8, text: 'Fans', url: '/fans' },
    { id: 9, text: 'News', url: '/news' },
    { id: 10, text: 'Shop', url: '/shop' }
]

function Header() {
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header>
            <div className="container header-content">

                <img
                    className="logo"
                    src="/img/dc-logo.png"
                    alt="DC Comics"
                />

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                <nav
                    id="main-navigation"
                    className={menuOpen ? 'nav-open' : ''}
                >
                    <ul>
                        {links.map((link) => (
                            <li key={link.id}>
                                <NavLink
                                    to={link.url}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        isActive ||
                                            (location.pathname === '/' && link.text === 'Comics')
                                            ? 'active'
                                            : ''
                                    }
                                >
                                    {link.text}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>
        </header>
    )
}

export default Header