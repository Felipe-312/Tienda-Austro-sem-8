# Tienda Austro - Semana 9

**Estudiante:** Felipe Armijos  
**Paralelo:** CY1  
**Proyecto:** Tienda Austro - estructura por secciones

Tienda Austro es un proyecto académico realizado con Astro para presentar productos inspirados en la artesanía del Austro ecuatoriano.

## Páginas

- Inicio: presenta beneficios, la sección **Nuestros artesanos** y productos destacados.
- Productos: catálogo de nueve productos.
- Nosotros: información general del proyecto.
- Contacto: formulario visual de demostración, preguntas frecuentes y una barra lateral con información referencial.

## Componentes

- `Header.astro`: navegación compartida, incluido el enlace Contacto.
- `Beneficio.astro`: componente que recibe datos mediante props.
- `secciones/Artesanos.astro`: muestra tres talleres desde un arreglo de datos.
- `ProductCard.astro`: tarjeta reutilizable para productos.

## Ejecutar localmente

Usa Node.js 22.23.4 o superior, abre la terminal en esta carpeta y ejecuta:

```bash
npm install
npm run dev
```

Para comprobar la compilación:

```bash
npm run build
npm run preview
```

## Publicación

- Repositorio: https://github.com/Felipe-312/Tienda-Austro-sem-8
- Publicación actual: https://felipe-312.github.io/Tienda-Austro-sem-8/
- Vercel: pendiente de configurar. La actividad de Semana 9 solicita una publicación en Vercel; no se debe reemplazar esta línea por un enlace inventado.

## Nota sobre el formulario

El formulario de Contacto es una maqueta académica y no envía datos. La ubicación, el horario y las redes sociales son datos de ejemplo para representar la barra lateral.
