# Semana 10 · Ampliación de Parte B

Este paquete completa la nueva consigna: páginas dinámicas de artesanos, dos productos nuevos y migas de pan en Contacto y Nosotros.

## Cambios incluidos

1. `src/data/artesanos.js`: arreglo de los tres talleres con slug, nombre, ciudad, especialidad, icono y descripción.
2. `src/pages/artesano/[slug].astro`: plantilla dinámica con `getStaticPaths()`, migas y enlace de regreso.
3. `src/components/secciones/Artesanos.astro`: ahora lee el arreglo externo y cada tarjeta enlaza a su página.
4. `src/data/productos.js`: agrega IDs 10 y 11, con dos imágenes SVG nuevas.
5. `src/pages/contacto.astro` y `src/pages/nosotros.astro`: incluyen migas.
6. `src/pages/mapa-del-sitio.astro`: añade enlaces a los perfiles de artesanos.

## Rutas nuevas

- `/artesano/taller-textil-del-austro/`
- `/artesano/taller-de-filigrana/`
- `/artesano/taller-de-ceramica/`
- `/producto/10/`
- `/producto/11/`

Los productos nuevos se ubican en categorías existentes (Joyería y Accesorios), por lo que no se crean categorías extra.

## Cómo aplicar los cambios

Copia los archivos y carpetas incluidos en este paquete sobre la raíz real del proyecto (la carpeta que contiene `package.json`, `src` y `public`). Reemplaza los archivos existentes cuando se solicite. No copies `node_modules`.

## Comprobar localmente

Usa Node.js 22.23.4 o posterior y ejecuta:

```bash
npm ci
npm run build
npm run dev
```

Prueba desde los enlaces del sitio, haciendo clic por el menú y las tarjetas.

## Subir a GitHub

```bash
git add .
git commit -m "semana 10: paginas de artesanos y dos productos nuevos"
git push
```

No subas `node_modules`. Antes de reemplazar archivos, conserva una copia de seguridad del proyecto.
