import { useState } from 'react'

function Shop() {
    const [cart, setCart] = useState([])

    const products = [
        { id: 1, name: 'Batman T-Shirt', price: 24.99, image: '/img/shop-batman-shirt.jpg' },
        { id: 2, name: 'Superman Hoodie', price: 49.99, image: '/img/shop-superman-hoodie.jpg' },
        { id: 3, name: 'Wonder Woman Mug', price: 14.99, image: '/img/shop-wonder-woman-mug.jpg' },
        { id: 4, name: 'Flash Cap', price: 19.99, image: '/img/shop-flash-cap.jpg' },
        { id: 5, name: 'Joker Funko Pop', price: 29.99, image: '/img/shop-joker-pop.jpg' },
        { id: 6, name: 'DC Backpack', price: 39.99, image: '/img/shop-dc-backpack.jpg' }
    ]

    function addToCart(product) {
        setCart(previousCart => [...previousCart, product])
    }

    const total = cart.reduce((sum, product) => sum + product.price, 0)

    return (
        <main>
            <div className="container">
                <h2 className="current-series">SHOP</h2>

                <div className="shop-cart">
                    <span>🛒 CART: {cart.length}</span>
                    <span>TOTAL: €{total.toFixed(2)}</span>

                    <button onClick={() => setCart([])}>
                        EMPTY CART
                    </button>
                </div>

                <div className="comics-grid shop-grid">
                    {products.map((product) => (
                        <div className="card shop-card" key={product.id}>
                            <div className="shop-image">
                                <img src={product.image} alt={product.name} />
                            </div>

                            <h3>{product.name}</h3>
                            <p>€{product.price.toFixed(2)}</p>

                            <button onClick={() => addToCart(product)}>
                                ADD TO CART
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default Shop