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
  nombreEsp: "Ladrillo Supremo",
  nombreCat: "Maó Suprem",
  descripcionEsp: "Supreme — Edición limitada 2016",
  descripcionCat: "Supreme — Edició limitada 2016",
  categoriaEsp: "Coleccionismo",
  categoriaCat: "Col·leccionisme",
  precioReal: 150,
  urlImagen:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Supreme_Brick.jpg/800px-Supreme_Brick.jpg",
  explicacionEsp:
    "Lanzado por la marca Supreme en 2016, este ladrillo de arcilla se convirtió en un icono del hype, llegando a revenderse por cientos de euros a pesar de ser un objeto de construcción común.",
  explicacionCat:
    "Llançat per la marca Supreme el 2016, aquest maó d'argila es va convertir en una icona del hype, arribant a revendres per centenars d'euros malgrat ser un objecte de construcció comú.",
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
