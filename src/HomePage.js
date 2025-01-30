import React from 'react';
import Footer from './components/Footer';

// Importación de imágenes
import product1 from './assets/images/1.png';
import product2 from './assets/images/7.png';
import product3 from './assets/images/8.png';

const HomePage = () => {
    return (
        <div>
            <header>
                <h1>Bienvenidos a Tierra de Café</h1>
                <p>Descubre los mejores granos de café seleccionados especialmente para ti.</p>
            </header>

            <h1>Productos Destacados</h1>
            <section className="products">
                <div className="product-card">
                    <img src={product1} alt="Producto 1" />
                    <h3>Café Premium</h3>
                    <p>$15.00</p>
                </div>
                <div className="product-card">
                    <img src={product2} alt="Producto 2" />
                    <h3>Café Orgánico</h3>
                    <p>$20.00</p>
                </div>
                <div className="product-card">
                    <img src={product3} alt="Producto 3" />
                    <h3>Café Descafeinado</h3>
                    <p>$18.00</p>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
