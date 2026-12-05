# Tienda Austro

**Estudiante:** Felipe Armijos  
**Asignatura:** Diseño Web  
**Proyecto:** Tienda Austro – Semana 8

Tienda Austro es un catálogo académico de productos artesanales inspirados en Cuenca y la región Austro del Ecuador. Está desarrollado con Astro.

## Funcionalidades y contenido

- Página de inicio con productos destacados.
- Catálogo con tarjetas de productos.
- Página Nosotros.
- Menú de navegación compartido.
- Componente reutilizable `Beneficio.astro` que recibe `icono`, `titulo` y `texto` mediante props.
- Nueve productos en `src/data/productos.js`, incluidos tres productos nuevos de la categoría Madera.
- Imágenes locales guardadas en `public/img/`.
- Análisis de maquetación en `docs/analisis-semana8.pdf`.

## Requisitos

Instala una versión de Node.js compatible con la versión de Astro indicada en `package.json`. Comprueba tu versión con `node -v`.

## Ejecutar el proyecto

Abre la terminal en esta carpeta, donde está `package.json`, y ejecuta:

```bash
npm install
npm run dev
```

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```text
Carpeta/
├── docs/
│   └── analisis-semana8.pdf
├── public/
│   ├── favicon.svg
│   └── img/
├── src/
│   ├── components/
│   │   ├── Beneficio.astro
│   │   ├── Header.astro
│   │   ├── ProductCard.astro
│   │   └── Fooder.astro
│   ├── data/
│   │   └── productos.js
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── index.astro
│       ├── productos.astro
│       └── nosotros.astro
├── .gitignore
├── astro.config.mjs
├── package.json
└── README.md
```

## Publicación

Repositorio GitHub: https://github.com/dragermen/Tienda-Austro-felipe-david  
URL de Vercel: pendiente de configurar y publicar.

> Antes de entregar, reemplaza esta línea por la URL real que Vercel asigne al proyecto y agrega una captura real del catálogo en este README.

## Declaración de uso de IA

Se utilizó ChatGPT como apoyo para organizar la ampliación del proyecto, proponer y revisar componentes Astro, agregar productos de ejemplo, preparar el análisis de maquetación y redactar documentación. El estudiante debe revisar, probar y comprender el código antes de entregarlo.
