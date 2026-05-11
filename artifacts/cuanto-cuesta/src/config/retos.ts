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
  nombreEsp: "1 KG DE PATATAS LA BONNOTTE",
  nombreCat: "1 KG DE PATATES LA BONNOTTE",
  descripcionEsp: "Noirmoutier, Francia — La patata más cara del mundo",
  descripcionCat: "Noirmoutier, França — La patata més cara del món",
  categoriaEsp: "Gastronomía",
  categoriaCat: "Gastronomia",
  precioReal: 500,
  urlImagen: "/images/la-bonnotte.png",
  explicacionEsp:
    "Una variedad cultivada en la isla de Noirmoutier, Francia. Su precio se debe a su extrema fragilidad, produccion limitada y recoleccion manual 90 dias despues de la siembra.",
  explicacionCat:
    "Una varietat cultivada a l'illa de Noirmoutier, Franca. El seu preu es deu a la seva extrema fragilitat, produccio limitada i collita manual 90 dies despres de la sembra.",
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
