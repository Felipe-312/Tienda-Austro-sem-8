# Lista de comprobación · Semana 10

## Código

- [ ] `src/data/navegacion.js` creado y el menú centralizado.
- [ ] `src/components/Migas.astro` creado.
- [ ] `src/components/Sidebar.astro` creado.
- [ ] `src/components/secciones/Categorias.astro` creado.
- [ ] `Header.astro` usa menú centralizado, botón móvil y tecla Escape.
- [ ] `ProductCard.astro` enlaza imagen, nombre y botón a `/producto/N`.
- [ ] `Footer.astro` contiene tres columnas.
- [ ] `Layout.astro` incluye `Footer` y «Saltar al contenido».
- [ ] `src/pages/producto/[id].astro` usa `getStaticPaths()`.
- [ ] `src/pages/categoria/[slug].astro` usa `getStaticPaths()`.
- [ ] `src/pages/mapa-del-sitio.astro` lista páginas, categorías, productos, precios y artesanos.
- [ ] `src/data/artesanos.js` contiene los datos de los tres talleres.
- [ ] `src/pages/artesano/[slug].astro` usa `getStaticPaths()`, migas y enlace de regreso.
- [ ] `src/components/secciones/Artesanos.astro` enlaza cada tarjeta a su perfil individual.
- [ ] `src/data/productos.js` incluye dos productos nuevos con IDs únicos.
- [ ] `contacto.astro` y `nosotros.astro` muestran migas de pan.
- [ ] `src/pages/404.astro` está creada.

## Pruebas

- [ ] `/productos/` abre el catálogo.
- [ ] `/producto/2/` muestra el Jarrón y sus migas.
- [ ] `/categoria/ceramica/` muestra Jarrón y Taza.
- [ ] Las tarjetas llevan a la página individual.
- [ ] Anterior/siguiente funciona y respeta el primero y último.
- [ ] El menú está activo en producto y categoría.
- [ ] El menú del celular abre, cierra y responde a Escape.
- [ ] El footer tiene las tres columnas.
- [ ] El mapa del sitio contiene los precios.
- [ ] `/producto/10/` y `/producto/11/` muestran los dos productos añadidos.
- [ ] Las tres tarjetas de artesanos abren sus perfiles individuales.
- [ ] Cada perfil de artesano muestra migas y un enlace para volver a la sección de Inicio.
- [ ] Contacto y Nosotros muestran migas de pan.
- [ ] `/producto/99/` muestra la página 404 en la publicación.
- [ ] No hay scroll horizontal en celular.

## Publicación y entrega

- [ ] `npm run build` termina sin errores.
- [ ] Se guarda el último commit en GitHub.
- [ ] Vercel muestra el despliegue con estado `Ready`.
- [ ] Se recorren los enlaces haciendo clic.
- [ ] El PDF IEEE incluye mapa, tabla de páginas, capturas, referencias IEEE y declaración de IA.
- [ ] Se sube el PDF al EVA y una copia a `docs/`.

## Nota sobre el conteo

La versión previa de Tienda Austro contiene 9 productos y 6 categorías. Esta ampliación agrega 2 productos y mantiene las 6 categorías; además genera 3 rutas de artesanos. Por tanto, se generan 11 rutas de producto, 6 de categoría y 3 de artesano. El ejemplo de 15 páginas de la guía está calculado para 6 productos y 5 categorías, por lo que el total de esta tienda será distinto. Este paquete conserva los productos y la categoría Madera de Semana 9 para no perder trabajo anterior.
