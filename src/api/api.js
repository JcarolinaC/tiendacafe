import axios from "axios";

const API_URL = "http://localhost:8091/usuarios";
const LOGIN_URL = "http://localhost:8091/login";

// Configurar axios para enviar cookies de sesión
axios.defaults.withCredentials = true; // Asegúrate de que las cookies se envíen en cada solicitud

export const login = async (correo, contraseña) => {
    try {
        const response = await axios.post(LOGIN_URL, {
            correo,  // Cambiar 'username' por 'correo'
            contraseña  // Cambiar 'password' por 'contraseña'
        });
        console.log("Login exitoso", response.data);
        const token = response.data.token;  // Aquí almacenamos el token
        localStorage.setItem('jwtToken', token);  // Guardar el token en localStorage
        console.log("Login exitoso", response.data);
        return response.data;
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        throw error;
    }
};

export const LoginForm = async (correo, contraseña) => {
    try {
        const response = await axios.post(LOGIN_URL, {
            correo,
            contraseña,
        });

        const { token, nombre } = response.data; // Extraer token y nombre del usuario

        localStorage.setItem("jwtToken", token); // Guardar el token en localStorage
        localStorage.setItem("nombreUsuario", nombre); // Guardar el nombre

        console.log("Login exitoso:", nombre);
        return response.data;
    } catch (error) {
        console.error("Error al iniciar sesión:", error.response.data);
        throw error;
    }
};



// Obtener todos los usuarios
export const listarUsuarios = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        throw error;  // Propagar el error
    }
};

// Obtener un usuario por ID
export const obtenerUsuarioPorId = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener el usuario:", error);
        throw error;
    }
};

// Crear un nuevo usuario
export const registrarUsuario = async (usuarios) => {
    try {
        const response = await axios.post(API_URL, usuarios);
        return response.data;
    } catch (error) {
        console.error("Error al guardar el usuario:", error);
        throw error;
    }
};

// Actualizar un usuario existente
export const actualizarUsuario = async (id, usuario) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, usuario);
        return response.data;
    } catch (error) {
        console.error("Error al actualizar el usuario:", error);
        throw error;
    }
};

// Eliminar un usuario
export const eliminarUsuario = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error("Error al eliminar el usuario:", error);
        throw error;
    }
};
