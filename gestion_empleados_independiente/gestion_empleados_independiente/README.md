# Módulo de Gestión de Empleados

Proyecto independiente que contiene únicamente el módulo de Gestión de Empleados del sistema CRC.

## Cómo ejecutarlo
1. Descomprima el archivo ZIP.
2. Abra la carpeta `gestion_empleados_independiente` en Visual Studio Code.
3. Abra `index.html` con Live Server. También puede abrir `pages/empleados.html` directamente.

## Funciones disponibles
- Listado de empleados.
- Búsqueda por nombre, documento, correo o rol.
- Filtro por estado.
- Registro y edición.
- Consulta de detalles.
- Eliminación con confirmación.
- Persistencia de cambios en el navegador mediante `localStorage`.

## Estructura
- `pages/empleados.html`: interfaz del módulo.
- `assets/css/main.css`: estilos propios.
- `assets/js/empleados.js`: lógica del módulo.
- `assets/js/tailwind-config.js`: configuración visual de Tailwind.

Nota: es un prototipo frontend. No utiliza servidor ni base de datos; los datos se guardan localmente en el navegador. Tailwind y las fuentes se cargan desde CDN, por lo que se requiere conexión a Internet para esos recursos.
