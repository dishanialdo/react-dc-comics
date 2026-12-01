const sections = [
    {
        id: 1,
        title: 'DC Comics',
        links: [
            'Characters',
            'Comics',
            'Movies',
            'TV',
            'Games',
            'Videos',
            'News'
        ]
    },
    {
        id: 2,
        title: 'Shop',
        links: [
            'Shop DC',
            'Shop DC Collectibles'
        ]
    },
    {
        id: 3,
        title: 'DC',
        links: [
            'Terms Of Use',
            'Privacy Policy',
            'Ad Choices',
            'Advertising',
            'Jobs',
            'Subscriptions',
            'Talent Workshops',
            'CPSC Certificates',
            'Ratings',
            'Shop Help',
            'Contact Us'
        ]
    },
    {
        id: 4,
        title: 'Sites',
        links: [
            'DC',
            'MAD Magazine',
            'DC Kids',
            'DC Universe',
            'DC Power Visa'
        ]
    }
]

const socials = [
    { id: 1, name: 'Facebook', image: '/img/footer-facebook.png' },
    { id: 2, name: 'Twitter', image: '/img/footer-twitter.png' },
    { id: 3, name: 'YouTube', image: '/img/footer-youtube.png' },
    { id: 4, name: 'Pinterest', image: '/img/footer-pinterest.png' },
    { id: 5, name: 'Periscope', image: '/img/footer-periscope.png' }
]

function Footer() {
    return (
        <footer>

            <div className="footer-top">
                <div className="container footer-content">

                    <div className="footer-links">
                        {sections.map((section) => (
                            <div className="footer-section" key={section.id}>
                                <h3>{section.title}</h3>

                                <ul>
                                    {section.links.map((link) => (
                                        <li key={link}>
                                            <a href="#">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-content">

                    <button className="signup">Sign-up now!</button>

                    <div className="socials">
                        <h3>Follow us</h3>

                        {socials.map((social) => (
                            <a href="#" key={social.id}>
                                <img src={social.image} alt={social.name} />
                            </a>
                        ))}
                    </div>

                </div>
            </div>

        </footer>
    )
}

export default Footer