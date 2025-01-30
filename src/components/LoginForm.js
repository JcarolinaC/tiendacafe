import React, { useState } from 'react';
import axios from 'axios';

function LoginForm({ setUser, setIsAdmin }) {
    const [error, setError] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const username = event.target.username.value;  // Correo del usuario
        const password = event.target.password.value;  // Contraseña del usuario

        // Realizar la petición al backend para autenticar al usuario
        try {
            const response = await axios.post("http://18.118.139.4:3000/login", {
                correo: username,  // Enviar el correo como 'correo'
                contraseña: password  // Enviar la contraseña como 'contraseña'
            });

            // Si la autenticación es exitosa, se recibe un token
            const token = response.data.token;

            if (token) {
                localStorage.setItem('token', token);  // Guardamos el token en localStorage

                // Aquí, dependiendo del backend, podrías tener información adicional sobre el usuario
                const user = { correo: username, role: 'user' };  // Solo un ejemplo, ajusta según lo que devuelva el backend
                setUser(user);
                setIsAdmin(false);  // Si es un usuario común, setea el estado apropiado

                // Aquí podrías redirigir a otra página si es necesario
                window.location.href = '/home';  // Ejemplo de redirección
            }
        } catch (error) {
            setError(true);  // Si ocurre un error (usuario o contraseña incorrectos)
            console.error("Error al autenticar al usuario:", error);
        }
    };

    return (
        <div className="login-container">
            <div className="avatar">
                <i className="fas fa-user"></i>
            </div>
            <h1>Iniciar Sesión</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <i className="fas fa-envelope"></i>
                    <input type="text" name="username" placeholder="Email ID" required />
                </div>
                <div className="input-group">
                    <i className="fas fa-lock"></i>
                    <input type="password" name="password" placeholder="Contraseña" required />
                </div>
                <div className="options">
                    <label>
                        <input type="checkbox" /> Recuérdame
                    </label>
                    <a href="#">¿Olvidó su contraseña?</a>
                </div>
                <button type="submit">Ingresar</button>
                {error && <p style={{ color: 'red' }}>Nombre de usuario o contraseña incorrectos.</p>}
            </form>
        </div>
    );
}

export default LoginForm;
