// Cart.js
import React, { useState, useEffect } from 'react';

const Cart = () => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(storedCart);
    }, []);

    // Función para eliminar un producto del carrito
    const deleteItem = (product) => {
        const updatedCart = cart.filter(item => item.name !== product.name);
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    // Función para calcular el total
    const getTotalAmount = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    // Función para manejar el checkout
    const handleCheckout = () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }
        window.location.href = '/checkout'; // Redirigir a la página de checkout
    };

    return (
        <div>
            <div className="home-container">
                <header>
                    <h1>Carrito de Compras</h1>
                </header>
            </div>

            <div className="container">
                <section className="section">
                    <div className="row">
                        <div className="col s12 l12">
                            <table id="cartTable" className="striped">
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Precio</th>
                                        <th>Cantidad</th>
                                        <th>Total</th>
                                        <th>Eliminar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart.map((item) => {
                                        const itemTotal = item.price * item.quantity;
                                        return (
                                            <tr key={item.name}>
                                                <td>{item.name}</td>
                                                <td>${item.price.toFixed(2)}</td>
                                                <td>{item.quantity}</td>
                                                <td>${itemTotal.toFixed(2)}</td>
                                                <td>
                                                    <button
                                                        className="btn delete-item"
                                                        onClick={() => deleteItem(item)}
                                                    >
                                                        Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            <div className="right-align">
                                <h5 id="totalAmount">Total: ${getTotalAmount().toFixed(2)}</h5>
                                <button
                                    id="checkoutBtn"
                                    className="btn-large"
                                    onClick={handleCheckout}
                                >
                                    Finalizar Compra
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Cart;
