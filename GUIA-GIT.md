# Guía de colaboración con Git — Tienda Café

Esta guía documenta los pasos para trabajar en ramas personales,
registrar los cambios y compartir los aportes con el equipo.

## Consultar el estado del proyecto

```bash
git status
git branch
```

Estos comandos permiten revisar los archivos modificados y la rama activa.

## Actualizar la rama principal

Antes de empezar un aporte, y sin cambios pendientes:

```bash
git switch master
git pull origin master
```

## Crear una rama personal

Reemplazar nombre-apellido por los datos del integrante:

```bash
git switch -c mantenimiento/nombre-apellido
```

## Registrar un aporte

Después de modificar y guardar el archivo, reemplazar nombre-del-archivo
por su nombre real:

```bash
git status
git add nombre-del-archivo
git diff --cached
git commit -m "Describe brevemente el aporte realizado"
```

git add prepara los cambios y git commit los registra en el historial local.

## Publicar la rama

```bash
git push -u origin mantenimiento/nombre-apellido
```

Después, crear un pull request en GitHub hacia master para que el equipo
revise el aporte antes de integrarlo.

## Buenas prácticas

- Verificar la rama activa antes de editar.
- Revisar los cambios antes de confirmar el commit.
- Usar mensajes que expliquen qué se modificó.
- No subir contraseñas, credenciales ni la carpeta node_modules.
- Leer el mensaje completo cuando un comando presente un error.