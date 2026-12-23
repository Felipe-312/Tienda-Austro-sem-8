# Tienda Austro · Semana 10

## Contenido de esta actualización

- `src/data/navegacion.js`: menú, rutas y estado activo centralizados.
- `src/components/Migas.astro`: migas de pan.
- `src/components/Sidebar.astro`: enlaces de categorías.
- `src/components/secciones/Categorias.astro`: navegación entre categorías.
- `src/components/Header.astro`: menú responsive y cierre con Escape.
- `src/components/ProductCard.astro`: imagen, título y botón abren el detalle del producto.
- `src/components/Footer.astro`: tres columnas con enlaces.
- `src/layouts/Layout.astro`: enlace “Saltar al contenido” y Footer común.
- `src/pages/producto/[id].astro`: detalle dinámico de cada producto.
- `src/pages/categoria/[slug].astro`: catálogo dinámico por categoría.
- `src/pages/mapa-del-sitio.astro`: mapa generado desde los datos, precios y perfiles de artesanos.
- `src/data/artesanos.js` y `src/pages/artesano/[slug].astro`: perfiles dinámicos de los tres talleres.
- Dos productos nuevos (IDs 10 y 11) con sus imágenes SVG.
- Migas de pan en Contacto y Nosotros.
- `src/pages/404.astro`: página para rutas inexistentes.

## Antes de reemplazar archivos

1. Guarda una copia de tu proyecto actual.
2. Descomprime este ZIP. El contenido de la aplicación está en la raíz del ZIP (donde están `package.json`, `src` y `public`).
3. Reemplaza en tu proyecto los archivos con el mismo nombre y conserva las carpetas.
4. Copia también `.github/workflows/deploy.yml` si deseas actualizar la automatización de GitHub Pages.
5. No subas `node_modules`.

## Ejecutar en Windows

Abre CMD/terminal en la carpeta donde está `package.json`. Este proyecto usa Astro 7.4.14 y solicita Node.js 22.23.4 o posterior. Comprueba primero con `node -v`; la versión 22.16.0 que aparecía en una captura anterior es más antigua y debe actualizarse antes de compilar. Ejecuta, uno por uno:

```bash
npm install
npm run build
npm run dev
```

La terminal mostrará la dirección local, normalmente `http://localhost:4321/`. Mantén la terminal abierta mientras pruebas.

## Publicar

Para GitHub mediante Git:

```bash
git add .
git commit -m "semana 10: navegación, rutas dinámicas y 404"
git push
```

El flujo `.github/workflows/deploy.yml` publica en GitHub Pages. Para Vercel, importa el repositorio y configura Root Directory en la raíz del proyecto, Build Command `npm run build` y Output Directory `dist`. El archivo `vercel.json` contiene esa configuración. El despliegue Vercel solo se completa cuando se crea y autoriza un proyecto en una cuenta Vercel.

## Rutas para comprobar

- `/` — Inicio
- `/productos/` — Catálogo
- `/producto/2/` — Jarrón de cerámica
- `/categoria/ceramica/` — Categoría Cerámica
- `/mapa-del-sitio/` — Mapa del sitio
- `/artesano/taller-textil-del-austro/` — perfil de taller textil
- `/artesano/taller-de-filigrana/` — perfil de filigrana
- `/artesano/taller-de-ceramica/` — perfil de cerámica
- `/producto/10/` y `/producto/11/` — los dos productos nuevos
- `/producto/99/` — página 404 (en el hosting publicado)

Los enlaces internos están construidos con rutas que empiezan por `/`, pero el helper `urlSitio()` añade la base de GitHub Pages cuando se compila allí. En Vercel y en local la base es `/`.

## Importante: número de páginas

El proyecto de Semana 9 contiene actualmente 9 productos y 6 categorías (incluida Madera). Por eso Astro generará una ruta para cada uno de esos productos y categorías: 9 detalles y 6 páginas de categoría. La consigna previa muestra un ejemplo de 6 productos y 5 categorías. Esta versión conserva los 9 productos previos y agrega 2; también conserva seis categorías y genera tres perfiles de artesanos. Por eso el total del sitio será mayor al ejemplo de 15 páginas.

Además, se conservan las páginas existentes `nosotros.astro` y `contacto.astro`.

## Evidencias para el PDF IEEE

1. Mapa de navegación dibujado con URLs.
2. Captura de `navegacion.js`, Header, Footer y Migas.
3. Captura de `ProductCard.astro` y detalle `/producto/2/`.
4. Captura de Sidebar y `/categoria/ceramica/`.
5. Captura de `mapa-del-sitio.astro` y el mapa en navegador.
6. Captura de `404.astro` y de `/producto/99/`.
7. Menú abierto en emulación móvil y menú cerrado con Escape.
8. Captura terminal con `npm run build` exitoso.
9. Captura del último commit y de Vercel en estado `Ready`.
10. Referencias bibliográficas en formato IEEE y declaración de uso de IA.

No uses imágenes ilustrativas como evidencia de tu proyecto: las capturas deben ser de tu propio VS Code, navegador y cuenta de publicación.
