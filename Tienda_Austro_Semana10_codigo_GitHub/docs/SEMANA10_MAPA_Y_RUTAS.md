# Mapa de navegación y rutas · Semana 10

```text
Inicio /
├── Productos /productos/
│   ├── Sombreros /categoria/sombreros/
│   │   └── Sombrero de paja toquilla /producto/1/
│   ├── Cerámica /categoria/ceramica/
│   │   ├── Jarrón de cerámica /producto/2/
│   │   └── Taza de barro /producto/5/
│   ├── Joyería /categoria/joyeria/
│   │   ├── Aretes de filigrana /producto/3/
│   │   └── Collar de semillas naturales /producto/10/
│   ├── Textiles /categoria/textiles/
│   │   └── Macana de Gualaceo /producto/4/
│   ├── Accesorios /categoria/accesorios/
│   │   ├── Bolso de paja /producto/6/
│   │   └── Canasto de fibras naturales /producto/11/
│   └── Madera /categoria/madera/
│       ├── Tabla de madera tallada /producto/7/
│       ├── Portavelas artesanal /producto/8/
│       └── Caja de recuerdos /producto/9/
├── Artesanos
│   ├── Taller textil del Austro /artesano/taller-textil-del-austro/
│   ├── Taller de filigrana /artesano/taller-de-filigrana/
│   └── Taller de cerámica /artesano/taller-de-ceramica/
├── Nosotros /nosotros/
├── Contacto /contacto/
├── Mapa del sitio /mapa-del-sitio/
└── Página no encontrada /404.html
```

Las páginas de categorías y productos se generan desde `productos.js` con `getStaticPaths()`. Las páginas individuales de artesanos se generan desde `artesanos.js` con `getStaticPaths()`.
