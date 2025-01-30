import React, { useState, useEffect } from 'react';
import './Checkout.css'; // Importamos el archivo CSS para los estilos

const Checkout = ({ cart }) => {
    const [orderTotal, setOrderTotal] = useState(0);

    useEffect(() => {
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
        });
        setOrderTotal(total);
    }, [cart]);

    const handlePayment = (event) => {
        event.preventDefault();
        // Lógica para procesar el pago
        alert('Pago realizado con éxito. ¡Gracias por su compra!');
        localStorage.removeItem('cart'); // Vaciar el carrito después del pago
        window.location.href = '/bill'; // Redirigir a la página de factura
    };

    return (
        <div className="checkout-container">
            <header>
                <h1>Checkout</h1>
                <p>Complete la información para finalizar su compra.</p>
            </header>

            <div className="order-summary">
                <h5>Resumen del Pedido</h5>
                <table className="order-summary-table">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item) => (
                            <tr key={item.name}>
                                <td>{item.name}</td>
                                <td>{item.quantity}</td>
                                <td>${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="total">
                    <h5>Total: ${orderTotal.toFixed(2)}</h5>
                </div>
            </div>

            <section className="payment-form">
                <h5>Información de Pago</h5>
                <form onSubmit={handlePayment}>
                    <div className="input-field">
                        <input type="text" id="cardNumber" pattern="\d{13,19}" title="Ingrese un número de tarjeta válido (13-19 dígitos)" required />
                        <label htmlFor="cardNumber">Número de Tarjeta</label>
                    </div>

                    <div className="input-field">
                        <input type="text" id="cardName" required />
                        <label htmlFor="cardName">Nombre en la Tarjeta</label>
                    </div>

                    <div className="input-field">
                        <input type="text" id="expiryDate" pattern="\d{2}/\d{2}" title="Ingrese la fecha de expiración en formato MM/AA" required />
                        <label htmlFor="expiryDate">Fecha de Expiración (MM/AA)</label>
                    </div>

                    <div className="input-field">
                        <input type="text" id="cvv" pattern="\d{3,4}" title="Ingrese un CVV válido (3-4 dígitos)" required />
                        <label htmlFor="cvv">CVV</label>
                    </div>

                    <button type="submit" className="btn-pay">Pagar Ahora</button>
                </form>
            </section>
        </div>
    );
};

export default Checkout;
