// ============================================================
//  ARCHIVO DE CONFIGURACIÓN DE RETOS — BATUT!
//  Edita este archivo para cambiar el producto del día.
//  No es necesario tocar Game.tsx.
// ============================================================

export interface Reto {
  nombre: string;
  descripcion: string;
  categoria: string;
  precioReal: number;
  urlImagen: string;
  explicacion: string;
}

// ── Reto activo ──────────────────────────────────────────────
// Cambia este objeto cada día para actualizar el juego.
export const RETO_HOY: Reto = {
  nombre: "Ladrillo Supremo",
  descripcion: "Supreme — Edición limitada 2016",
  categoria: "Coleccionismo",
  precioReal: 150,
  urlImagen:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Supreme_Brick.jpg/800px-Supreme_Brick.jpg",
  explicacion:
    "Lanzado por la marca Supreme en 2016, este ladrillo de arcilla se convirtió en un icono del hype, llegando a revenderse por cientos de euros a pesar de ser un objeto de construcción común.",
};

// ── Archivo de retos anteriores (referencia) ─────────────────
// Puedes guardar aquí los retos pasados como historial.
export const RETOS_PASADOS: Reto[] = [
  {
    nombre: "AirPods Pro (2ª Gen)",
    descripcion: "Apple — Cancelación activa de ruido",
    categoria: "Tecnología",
    precioReal: 249,
    urlImagen:
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQTQ3?wid=532&hei=532&fmt=png-alpha&.v=1660803972361",
    explicacion:
      "Los AirPods Pro de 2ª generación incorporan el chip H2 de Apple con cancelación activa de ruido mejorada y audio espacial personalizado.",
  },
];
