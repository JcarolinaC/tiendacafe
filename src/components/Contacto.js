// components/Contacto.js
import React, { useState } from 'react';
import cafetalImage from '../assets/images/cafetal.jpg';  // Importamos la imagen cafetal
import frutosImage from '../assets/images/frutos.jpeg';  // Importamos la imagen frutos

const Contacto = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setError('Todos los campos son obligatorios.');
            return;
        }

        setSubmitted(true);
        setError(null);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="contact-container">
            <div className="form-container">
                <h1 className="form-title">Contáctanos</h1>

                <p className="info-text">¡Nos encantaría saber de ti! Si tienes alguna pregunta, sugerencia o comentario, por favor completa el formulario a continuación. Estaremos encantados de responderte.</p>

                <form onSubmit={handleSubmit} className="contact-form">
                    {submitted && !error && <div className="success-message">¡Gracias por tu mensaje! Nos pondremos en contacto pronto.</div>}
                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="name">Nombre</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Tu nombre"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Tu correo"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Mensaje</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Escribe tu mensaje"
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn-primary">Enviar</button>
                </form>
            </div>

            {/* Contenedor para la imagen y el formulario */}
            <div className="image-container">
                {/* Primera imagen */}
                <div className="image-item">
                    <img src={cafetalImage} alt="Cafetal" className="contact-image" />
                </div>

                {/* Segunda imagen debajo de la primera */}
                <div className="image-item">
                    <img src={frutosImage} alt="Frutos del Café" className="contact-image" />
                </div>
            </div>
        </div>
    );
};

export default Contacto;
