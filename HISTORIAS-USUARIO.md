# Historias de Usuario – Tienda de Café

## Introducción

Las siguientes historias de usuario fueron definidas para orientar la evolución y mantenimiento del proyecto Tienda de Café. Cada historia representa una necesidad funcional que puede ser implementada sobre el proyecto existente y posteriormente gestionada mediante Git y GitHub.

Las historias se plantean desde la perspectiva del usuario final y permiten organizar el trabajo colaborativo del equipo mediante diferentes ramas, commits y aportes al repositorio.

---

## HU01 – Visualización de productos

**Como:** cliente de la tienda de café.

**Quiero:** visualizar los productos disponibles en la tienda.

**Para:** conocer las opciones de café y sus características antes de realizar una compra.

### Criterios de aceptación

- El sistema debe permitir acceder a la sección de productos.
- Los productos deben mostrarse de manera organizada.
- Cada producto debe presentar información relevante para el cliente.
- La interfaz debe permitir al usuario identificar fácilmente los productos disponibles.

### Prioridad

Alta.

---

## HU02 – Gestión del carrito de compras

**Como:** cliente de la tienda de café.

**Quiero:** agregar productos al carrito de compras y consultar los productos seleccionados.

**Para:** revisar mi compra antes de realizar el proceso de pago.

### Criterios de aceptación

- El usuario debe poder agregar un producto al carrito.
- El sistema debe mostrar los productos agregados.
- El carrito debe permitir consultar la cantidad de productos seleccionados.
- El sistema debe mostrar el valor correspondiente de los productos incluidos en el carrito.
- El usuario debe poder modificar o retirar productos del carrito cuando sea necesario.

### Prioridad

Alta.

---

## HU03 – Proceso de checkout

**Como:** cliente de la tienda de café.

**Quiero:** realizar el proceso de checkout de los productos seleccionados.

**Para:** completar la información necesaria para finalizar mi compra.

### Criterios de aceptación

- El usuario debe poder acceder al proceso de checkout desde el carrito.
- El sistema debe mostrar un resumen de los productos seleccionados.
- El usuario debe poder ingresar la información solicitada para continuar con el proceso.
- El sistema debe validar que los datos requeridos hayan sido diligenciados.
- El usuario debe recibir una confirmación cuando el proceso se complete correctamente.

### Prioridad

Alta.

---

## HU04 – Registro e inicio de sesión

**Como:** usuario de la tienda de café.

**Quiero:** registrarme e iniciar sesión en la plataforma.

**Para:** acceder a las funcionalidades que requieren identificación dentro del sistema.

### Criterios de aceptación

- El sistema debe permitir registrar un nuevo usuario.
- El formulario de registro debe solicitar la información necesaria.
- El sistema debe permitir iniciar sesión con las credenciales registradas.
- El sistema debe validar los datos ingresados.
- El usuario debe recibir información cuando los datos ingresados sean incorrectos.
- El sistema debe permitir cerrar la sesión cuando corresponda.

### Prioridad

Media-Alta.

---

## HU05 – Formulario de contacto

**Como:** cliente de la tienda de café.

**Quiero:** enviar un mensaje mediante el formulario de contacto.

**Para:** comunicarme con la tienda y solicitar información, realizar preguntas o expresar inquietudes.

### Criterios de aceptación

- El sistema debe permitir acceder a la sección de contacto.
- El usuario debe poder diligenciar los campos solicitados.
- El sistema debe validar los campos obligatorios.
- El usuario debe recibir una confirmación cuando el formulario sea enviado correctamente.
- El formulario debe presentar mensajes claros cuando existan datos faltantes o incorrectos.

### Prioridad

Media.

---

## Resumen de historias de usuario

| Código | Historia | Funcionalidad relacionada |
|---|---|---|
| HU01 | Visualización de productos | Productos |
| HU02 | Gestión del carrito | Carrito |
| HU03 | Proceso de checkout | Checkout |
| HU04 | Registro e inicio de sesión | Usuarios |
| HU05 | Formulario de contacto | Contacto |

## Relación con el mantenimiento de software

Las historias de usuario permiten organizar las modificaciones que se realizarán sobre el proyecto Tienda de Café. Cada funcionalidad puede ser desarrollada de manera independiente mediante ramas de Git, registrando los cambios realizados por medio de commits y posteriormente integrándolos al repositorio principal.

De esta manera, el proyecto puede evolucionar de forma controlada y trazable, permitiendo identificar qué funcionalidad fue modificada, quién realizó el aporte y qué cambios fueron incorporados al producto de software.