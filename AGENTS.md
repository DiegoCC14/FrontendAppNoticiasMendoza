# Instrucciones para agentes

## Proyecto

- Sitio de noticias de Mendoza hecho con React 19 y Vite 8.
- `src/App.jsx` contiene la carga y normalización de noticias, búsqueda, filtros, paginación y tarjetas.
- `src/styles.css` contiene los estilos globales y responsivos. `src/main.jsx` monta la aplicación.
- Las noticias llegan desde `DATA_URL` en `src/App.jsx`; no dupliques ese contenido en el código.
- La interfaz y los mensajes están en español rioplatense. Conservá ese idioma y el tono actual.

## Reglas de cambios

- Antes de editar, revisá este archivo, `DESIGN.md` y los componentes relacionados con el cambio.
- Conservá el diseño, la estructura sencilla y los patrones existentes. Evitá sumar dependencias para tareas que React, CSS o las APIs del navegador ya cubren.
- Mantené el orden de noticias por fecha descendente, 12 noticias por página y la carga de imágenes al acercarse a la vista mediante `IntersectionObserver`.
- Conservá búsqueda, filtros, navegación accesible por teclado, estados de carga/error/vacío y diseño adaptable.
- No cambies fuentes, textos de marca, colores ni enlaces externos sin que el pedido lo requiera.
- No sobrescribas cambios locales que no correspondan a tu tarea. Limita las modificaciones a los archivos necesarios.
- No agregues paquetes sin una necesidad concreta. Si cambias dependencias, actualizá `package-lock.json` con npm.

## Comandos

- `npm run dev`: iniciar el servidor local.
- `npm run build`: compilar para producción.
- `npm run preview`: servir localmente la compilación.
- No hay un script de pruebas configurado en `package.json`.

## Al terminar

- Resume los archivos cambiados y el comportamiento afectado.
- Indica qué comando de verificación ejecutaste y su resultado. Si no ejecutaste ninguno, dilo explícitamente.
