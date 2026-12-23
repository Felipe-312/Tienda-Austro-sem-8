// Datos de Tienda Austro. Las imágenes usan BASE_URL para funcionar
// tanto en GitHub Pages como en Vercel.
const base = import.meta.env.BASE_URL;

export const productos = [
  {
    id: 1,
    nombre: 'Sombrero de paja toquilla',
    categoria: 'Sombreros',
    precio: 45.0,
    imagen: `${base}img/sombrero.svg`,
    descripcion: 'Tejido a mano en Sígsig. Fresco, liviano y enrollable.',
    destacado: true,
  },
  {
    id: 2,
    nombre: 'Jarrón de cerámica',
    categoria: 'Cerámica',
    precio: 28.5,
    imagen: `${base}img/jarron.svg`,
    descripcion: 'Cerámica esmaltada con motivos cañaris, hecha en Cuenca.',
    destacado: true,
  },
  {
    id: 3,
    nombre: 'Aretes de filigrana',
    categoria: 'Joyería',
    precio: 35.0,
    imagen: `${base}img/aretes.svg`,
    descripcion: 'Plata 950 trabajada hilo por hilo en Chordeleg.',
    destacado: true,
  },
  {
    id: 4,
    nombre: 'Macana de Gualaceo',
    categoria: 'Textiles',
    precio: 60.0,
    imagen: `${base}img/poncho.svg`,
    descripcion: 'Chal tejido con la técnica ancestral del ikat.',
    destacado: false,
  },
  {
    id: 5,
    nombre: 'Taza de barro',
    categoria: 'Cerámica',
    precio: 8.75,
    imagen: `${base}img/taza.svg`,
    descripcion: 'Ideal para el café de la mañana o un agua de pítimas.',
    destacado: false,
  },
  {
    id: 6,
    nombre: 'Bolso de paja',
    categoria: 'Accesorios',
    precio: 22.0,
    imagen: `${base}img/bolso.svg`,
    descripcion: 'Bolso tejido, resistente y perfecto para el mercado.',
    destacado: false,
  },
  {
    id: 7,
    nombre: 'Tabla de madera tallada',
    categoria: 'Madera',
    precio: 18.5,
    imagen: `${base}img/tabla-madera.svg`,
    descripcion: 'Tabla decorativa tallada por artesanos del Austro.',
    destacado: true,
  },
  {
    id: 8,
    nombre: 'Portavelas artesanal',
    categoria: 'Madera',
    precio: 14.0,
    imagen: `${base}img/portavelas.svg`,
    descripcion: 'Portavelas de madera para decorar cualquier espacio.',
    destacado: false,
  },
  {
    id: 9,
    nombre: 'Caja de recuerdos',
    categoria: 'Madera',
    precio: 24.0,
    imagen: `${base}img/caja-recuerdos.svg`,
    descripcion: 'Caja de madera con acabado natural y diseño sencillo.',
    destacado: false,
  },
  {
    id: 10,
    nombre: 'Collar de semillas naturales',
    categoria: 'Joyería',
    precio: 19.5,
    imagen: `${base}img/collar-semillas.svg`,
    descripcion: 'Collar decorativo inspirado en materiales naturales de la región.',
    destacado: false,
  },
  {
    id: 11,
    nombre: 'Canasto de fibras naturales',
    categoria: 'Accesorios',
    precio: 32.0,
    imagen: `${base}img/canasto-fibra.svg`,
    descripcion: 'Canasto tejido para organizar objetos y decorar el hogar.',
    destacado: true,
  },
];

// Categorías calculadas a partir de los productos existentes.
export const categorias = [...new Set(productos.map((producto) => producto.categoria))];

// Convierte nombres como "Joyería" en slugs como "joyeria".
export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
