import React, { useState, useEffect } from 'react';

function Bill() {
    const [orderId, setOrderId] = useState('');
    const [orderDetails, setOrderDetails] = useState([]);
    const [total, setTotal] = useState(0);
    const [customerName] = useState('Juan Pérez'); // Ejemplo
    const [address] = useState('Calle Falsa 123'); // Ejemplo

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');
        setOrderId(orderId);

        // Ejemplo de detalles del pedido
        const details = [
            { product: 'Café Premium', quantity: 1, price: 15.00 },
            { product: 'Café Orgánico', quantity: 1, price: 20.00 }
        ];
        setOrderDetails(details);

        let totalAmount = 0;
        details.forEach(item => {
            totalAmount += item.price * item.quantity;
        });
        setTotal(totalAmount);
    }, []);

    const downloadInvoice = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.text('Factura', 10, 10);
        doc.text(`Orden ID: ${orderId}`, 10, 20);
        doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 10, 30);
        doc.text(`Nombre del Cliente: ${customerName}`, 10, 40);
        doc.text(`Dirección: ${address}`, 10, 50);
        doc.text('Detalles del Pedido:', 10, 60);

        let y = 70;
        orderDetails.forEach(item => {
            doc.text(`${item.product} - ${item.quantity} - $${item.price.toFixed(2)}`, 10, y);
            y += 10;
        });

        doc.text(`Total: $${total.toFixed(2)}`, 10, y);
        doc.save('factura.pdf');
    };

    return (
        <div className="container">
            <header>
                <h1>Gracias por su compra. Aquí está su factura.</h1>
            </header>

            <section className="invoice">
                <div className="logo-container">
                    <img src="/photos/10.png" alt="Logo Tierra de Café" />
                </div>
                <h5>Factura</h5>
                <p>Orden ID: <span>{orderId}</span></p>
                <p>Fecha: <span>{new Date().toLocaleDateString()}</span></p>
                <p>Nombre del Cliente: <span>{customerName}</span></p>
                <p>Dirección: <span>{address}</span></p>
                <table className="striped">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderDetails.map((item, index) => (
                            <tr key={index}>
                                <td>{item.product}</td>
                                <td>{item.quantity}</td>
                                <td>${item.price.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <h5>Total: <span>${total.toFixed(2)}</span></h5>
                <button onClick={downloadInvoice} className="btn-large">Descargar Factura</button>
            </section>
        </div>
    );
}

export default Bill;
