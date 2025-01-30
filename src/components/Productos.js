import React, { useState, useEffect } from 'react';
import './styles.css';

import coffeeImage1 from '../assets/images/1.png';
import coffeeImage7 from '../assets/images/7.png';
import coffeeImage8 from '../assets/images/8.png';
import coffeeImage9 from '../assets/images/9.png';
import coffeeImage10 from '../assets/images/10.png';


const Productos = () => {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        const existingProduct = cart.find(item => item.name === product.name);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
        alert(`${product.name} ha sido agregado al carrito.`);
    };


    const products = [
        { name: 'Café Premium', price: 15.00, image: coffeeImage1 },
        { name: 'Café Orgánico', price: 20.00, image: coffeeImage7 },
        { name: 'Café Descafeinado', price: 18.00, image: coffeeImage8 },
        { name: 'Café de Especialidad', price: 22.00, image: coffeeImage9 },
        { name: 'Café Exótico', price: 25.00, image: coffeeImage10 }
    ];

    return (
        <div className="home-container">
            {/* Navbar and other content */}
            <header>
                <h1>Productos</h1>
                <p>Explora nuestra variedad de cafés seleccionados especialmente para ti.</p>
            </header>

            <section className="products">
                {products.map((product, index) => (
                    <div className="product-card" key={index}>
                        <img src={product.image} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p>${product.price.toFixed(2)}</p>
                        <button className="btn add-to-cart" onClick={() => addToCart(product)}>Agregar</button>
                    </div>
                ))}
            </section>

            <footer>
                {/* Footer content */}
            </footer>
        </div>
    );
};

export default Productos;
