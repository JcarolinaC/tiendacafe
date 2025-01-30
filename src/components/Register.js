import React, { useState } from 'react';
import { registrarUsuario } from '../api/api';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        apellido: '',
        documento: '',
        email: '',
        telefono: '',
        password: '',
        confirmPassword: '',
    });

    const [showPopup, setShowPopup] = useState(false);

    // Maneja cambios en los campos del formulario
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Maneja el envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validar que las contraseñas coincidan
        if (formData.password !== formData.confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        // Construir los datos enviados al backend
        const userData = {
            nombre: formData.name,
            apellido: formData.apellido,
            documento: formData.documento,
            correo: formData.email,
            telefono: formData.telefono,
            contraseña: formData.password,
            idrol: 2, // El rol que corresponda según tu lógica de negocio
        };

        try {
            console.log("Datos enviados al backend:", userData); // Para depuración
            const response = await registrarUsuario(userData);

            console.log("Usuario registrado:", response.data);
            setShowPopup(true);

            // Reinicia el formulario tras el registro exitoso
            setFormData({
                name: '',
                apellido: '',
                documento: '',
                email: '',
                telefono: '',
                password: '',
                confirmPassword: '',
            });
        } catch (error) {
            console.error("Error al registrar usuario:", error);
            alert("Error al registrar usuario. Revisa los datos enviados o contacta al administrador.");
        }
    };

    const handleClosePopup = () => {
        setShowPopup(false);
    };

    return (
        <div className="container">
            <div className="register-container">
                <div className="avatar">
                    <i className="fas fa-user"></i>
                </div>
                <h1>Registro</h1>
                <form onSubmit={handleSubmit} id="register-form">
                    <div className="input-group">
                        <i className="fas fa-user"></i>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Nombre Completo"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-user"></i>
                        <input
                            type="text"
                            id="apellido"
                            name="apellido"
                            value={formData.apellido}
                            onChange={handleChange}
                            placeholder="Apellido"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-id-card"></i>
                        <input
                            type="number"
                            id="documento"
                            name="documento"
                            value={formData.documento}
                            onChange={handleChange}
                            placeholder="Documento"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-envelope"></i>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-phone"></i>
                        <input
                            type="number"
                            id="telefono"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="Teléfono"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-lock"></i>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Contraseña"
                            required
                        />
                    </div>
                    <div className="input-group">
                        <i className="fas fa-lock"></i>
                        <input
                            type="password"
                            id="confirm-password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirmar Contraseña"
                            required
                        />
                    </div>
                    <button type="submit">Registrarse</button>
                </form>
            </div>

            {showPopup && (
                <div id="success-popup" className="popup">
                    <div className="popup-content">
                        <h1 style={{ color: 'rgb(65, 200, 65)' }}>
                            ¡Usuario registrado exitosamente!
                        </h1>
                        <button onClick={handleClosePopup} id="close-popup">
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Register;
