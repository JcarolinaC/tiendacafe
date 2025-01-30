// src/components/Usuario.js
import React from 'react';

const Usuario = () => {
    return (
        <div className="usuario-container">
            <h1>Administración de Usuario</h1>
            <div className="filters">
                <label htmlFor="idFilter">Identificación:</label>
                <input type="text" id="idFilter" placeholder="Buscar por Identificación" />
                <label htmlFor="nameFilter">Nombres:</label>
                <input type="text" id="nameFilter" placeholder="Buscar por Nombres" />
                <label htmlFor="surnameFilter">Apellidos:</label>
                <input type="text" id="surnameFilter" placeholder="Buscar por Apellidos" />
                <button id="searchBtn">Buscar</button> {/* Botón de búsqueda */}
            </div>
            <table className="striped">
                <thead>
                    <tr>
                        <th>Identificación</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Operación</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Aquí puedes agregar datos estáticos o dinámicos */}
                    <tr>
                        <td>123456789</td>
                        <td>Juan Camilo</td>
                        <td>Jimenez</td>
                        <td>Comprador</td>
                    </tr>
                    {/* Otros usuarios */}
                </tbody>
            </table>
        </div>
    );
};

export default Usuario;
