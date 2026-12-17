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
- [ ] `src/pages/mapa-del-sitio.astro` lista páginas, categorías, productos y precios.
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

La versión previa de Tienda Austro contiene 9 productos y 6 categorías, por lo que se generan 9 rutas de producto y 6 rutas de categoría. El ejemplo de 15 páginas de la guía está calculado para 6 productos y 5 categorías. Este paquete conserva los productos y la categoría Madera de Semana 9 para no perder trabajo anterior.
