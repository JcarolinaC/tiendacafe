// src/components/Footer.js
import React from 'react';

const Footer = () => {
    return (
        <footer>
            <div className="footer-container">
                <div className="footer-logo">
                    <h2>Tierra de Café</h2>
                </div>
                <div className="footer-links">
                    <a href="index.html">Inicio</a>
                    <a href="about.html">Productos</a>
                    <a href="#">Sobre Nosotros</a>
                    <a href="#">Contacto</a>
                </div>
                <div className="footer-social">
                    <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
                    <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
                    <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
                </div>
                <div className="footer-info">
                    <p>&copy; 2024 Tierra de Café. Todos los derechos reservados.</p>
                    <p>Contacto: info@Tierra de Café.com</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
