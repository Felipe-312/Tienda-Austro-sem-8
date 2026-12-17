// Tienda Austro · navegación centralizada para Header, Footer y mapa del sitio.
// Todas las rutas que se pasan a urlSitio empiezan con "/".

const base = import.meta.env.BASE_URL || "/";
const prefijoBase = base === "/" ? "" : base.replace(/\/$/, "");

export function urlSitio(ruta = "/") {
  const rutaConBarra = ruta.startsWith("/") ? ruta : `/${ruta}`;
  const rutaLimpia = rutaConBarra === "/"
    ? "/"
    : `/${rutaConBarra.slice(1).replace(/\/+$/, "")}/`;
  return `${prefijoBase}${rutaLimpia}`;
}

export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Contacto", href: "/contacto" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
];

function normalizarRuta(ruta) {
  let resultado = ruta || "/";
  if (prefijoBase && resultado.startsWith(prefijoBase)) {
    resultado = resultado.slice(prefijoBase.length) || "/";
  }
  return resultado.replace(/\/+$/, "") || "/";
}

export function esActivo(href, rutaActual) {
  const actual = normalizarRuta(rutaActual);
  const destino = normalizarRuta(href);

  if (destino === "/") return actual === "/";
  if (destino === "/productos") {
    return actual === "/productos" || actual.startsWith("/producto/") || actual.startsWith("/categoria/");
  }
  return actual === destino || actual.startsWith(`${destino}/`);
}
