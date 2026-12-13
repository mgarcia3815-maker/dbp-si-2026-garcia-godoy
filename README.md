# DBP 2026 - Desarrollo Basado en Plataformas

Asignatura: Desarrollo Basado en Plataformas - Paralelo A

## Integrantes

* María Fernanda García Cedeño - mgarcia3815-maker
* Pablo Alexander Godoy Palacios - pgodoy5965-max

## Proyectos

* garcia/clase10-mi-primer-backend: aplicación de registro de usuarios con Node.js y Express. Guarda los datos en una base SQLite y cifra las contraseñas con bcryptjs. Incluye un formulario web para registrar usuarios y listar los ya registrados.
* godoy/clase10-mi-primer-backend: API REST de un catálogo de productos con Node.js, Express y SQLite. Permite listar, crear, actualizar y eliminar productos en /api/productos.

## Cómo ejecutar

Dentro de la carpeta de cada proyecto:

npm install
node server.js

Luego abrir http://localhost:3000 en el navegador. La base de datos usuarios.db se crea automáticamente al iniciar el servidor.

En godoy/clase10-mi-primer-backend no hay interfaz web: después de node server.js se prueba la API en http://localhost:3000/api/productos. La base de datos catalogo.db se crea automáticamente al iniciar el servidor.

