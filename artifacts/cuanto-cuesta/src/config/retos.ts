// ============================================================
//  ARCHIVO DE CONFIGURACIÓN DE RETOS — BATUT!
//  Edita este archivo para cambiar el producto del día.
//  No es necesario tocar Game.tsx.
// ============================================================

export interface Reto {
  nombreEsp: string;
  nombreCat: string;
  descripcionEsp: string;
  descripcionCat: string;
  categoriaEsp: string;
  categoriaCat: string;
  precioReal: number;
  urlImagen: string;
  explicacionEsp: string;
  explicacionCat: string;
}

// ── Reto activo ──────────────────────────────────────────────
// Cambia este objeto cada día para actualizar el juego.
export const RETO_HOY: Reto = {
  nombreEsp: "Ladrillo Supremo (Supreme)",
  nombreCat: "Maó Suprem (Supreme)",
  descripcionEsp: "Supreme — Edición limitada 2016",
  descripcionCat: "Supreme — Edició limitada 2016",
  categoriaEsp: "Coleccionismo",
  categoriaCat: "Col·leccionisme",
  precioReal: 150,
  urlImagen: "https://images.unsplash.com/photo-1590234930335-502801e05031?q=80&w=1000",
  explicacionEsp:
    "Un ladrillo de arcilla lanzado por Supreme en 2016. Se convirtio en un objeto de culto, llegando a revenderse por cientos de euros como pieza de coleccionismo.",
  explicacionCat:
    "Un totxo d'argila llançat per Supreme el 2016. Es va convertir en un objecte de culte, arribant a revendre's per centenars d'euros com a peca de col·leccionisme.",
};

// ── Historial de retos anteriores ───────────────────────────
export const RETOS_PASADOS: Reto[] = [
  {
    nombreEsp: "AirPods Pro (2ª Gen)",
    nombreCat: "AirPods Pro (2a Gen)",
    descripcionEsp: "Apple — Cancelación activa de ruido",
    descripcionCat: "Apple — Cancel·lació activa de soroll",
    categoriaEsp: "Tecnología",
    categoriaCat: "Tecnologia",
    precioReal: 249,
    urlImagen:
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQTQ3?wid=532&hei=532&fmt=png-alpha&.v=1660803972361",
    explicacionEsp:
      "Los AirPods Pro de 2ª generación incorporan el chip H2 de Apple con cancelación activa de ruido mejorada y audio espacial personalizado.",
    explicacionCat:
      "Els AirPods Pro de 2a generació incorporen el xip H2 d'Apple amb cancel·lació activa de soroll millorada i àudio espacial personalitzat.",
  },
];
