import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isAdmin }) => {
    return (
        <nav>
            <div className="navbar">
                <div className="navbar-brand">
                    <Link to="/">Tierra de Café</Link>
                </div>
                <ul className="navbar-nav">
                    <li><Link to="/home">Inicio</Link></li>
                    <li><Link to="/products">Productos</Link></li>
                    <li><Link to="/about">Sobre Nosotros</Link></li>
                    <li><Link to="/contact">Contacto</Link></li>
                    <li><Link to="/cart">Carrito</Link></li>
                    <li><Link to="/login">Iniciar Sesión</Link></li>
                    <li><Link to="/register">Registrarse</Link></li>
                    {/* Solo mostrar el enlace de "Usuario" si es administrador */}
                    {isAdmin && <li><Link to="/usuario">Usuario</Link></li>}
                    {isAdmin && <li><Link to="/admin">Administración</Link></li>} {/* Solo visible si es admin */}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
