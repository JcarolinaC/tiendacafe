import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import LoginForm from './components/LoginForm';
import Register from './components/Register';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Productos from './components/Productos';
import Bill from './components/Bill';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import SobreNosotros from './components/SobreNosotros';
import Contacto from './components/Contacto'; 

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);  // Estado para el usuario
  const [isAdmin, setIsAdmin] = useState(false);  // Estado para verificar si el usuario es admin

  // Cargar el carrito desde el localStorage cuando se monta el componente
  useEffect(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem('cart'));
      setCart(Array.isArray(storedCart) ? storedCart : []);
    } catch {
      setCart([]); // localStorage corrupto o vacío: carrito vacío
      localStorage.removeItem('cart');
    }
  }, []);

  // Función para agregar productos al carrito
  const addToCart = (product) => {
    const updatedCart = [...cart];
    const existingProduct = updatedCart.find(item => item.name === product.name);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      updatedCart.push({ ...product, quantity: 1 });
    }

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // Función para eliminar productos del carrito
  const removeFromCart = (product) => {
    const updatedCart = cart.filter(item => item.name !== product.name);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  return (
    <Router>
      <div className="App">
        <Navbar isAdmin={isAdmin} /> {/* Pasamos isAdmin al Navbar */}
        <div className="container">
          <Routes>
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginForm setUser={setUser} setIsAdmin={setIsAdmin} />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/products"
              element={<Productos addToCart={addToCart} />}
            />
            <Route
              path="/cart"
              element={<Cart cart={cart} removeFromCart={removeFromCart} />}
            />
            <Route path="/checkout" element={<Checkout cart={cart} />} />
            <Route path="/bill" element={<Bill />} />
            <Route path="/about" element={<SobreNosotros />} /> {/* Nueva ruta */}
            <Route path="/contact" element={<Contacto />} /> {/* Ruta de Contacto */}
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
