const items = [
    {
        id: 1,
        text: 'Digital Comics',
        image: '/img/buy-comics-digital-comics.png'
    },
    {
        id: 2,
        text: 'DC Merchandise',
        image: '/img/buy-comics-merchandise.png'
    },
    {
        id: 3,
        text: 'Subscription',
        image: '/img/buy-comics-subscriptions.png'
    },
    {
        id: 4,
        text: 'Comic Shop Locator',
        image: '/img/buy-comics-shop-locator.png'
    },
    {
        id: 5,
        text: 'DC Power Visa',
        image: '/img/buy-dc-power-visa.svg'
    }
]

function BuyComics() {
    return (
        <section className="buy-comics">
            <div className="container">
                <ul>
                    {items.map((item) => (
                        <li key={item.id}>
                            <a href="#">
                                <img src={item.image} alt={item.text} />
                                <span>{item.text}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default BuyComics