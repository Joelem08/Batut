import { useState, useEffect, useCallback } from "react";

// ============================================================
//  CONFIGURACIÓN — Cambia estos valores para el reto de hoy
// ============================================================
const NOMBRE = "AirPods Pro (2ª Gen)";
const DESCRIPCION = "Apple — Cancelació activa de soroll";
const CATEGORIA = "Tecnologia";
const PRECIO_REAL = 249;
const URL_IMAGEN =
  "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQTQ3?wid=532&hei=532&fmt=png-alpha&.v=1660803972361";
const URL_WEB = "https://batut.replit.app";
// ============================================================

const HOY = new Date().toISOString().slice(0, 10);
const LS_KEY = `batut-${HOY}`;

// ── Traducciones ─────────────────────────────────────────────
const T = {
  esp: {
    retodiario: "RETO DIARIO",
    subtitulo: "adivina el precio",
    instruccion: "Mueve el slider y pulsa Apostar",
    tuapuesta: "Tu apuesta",
    precioreal: "Precio real",
    apostar: "APOSTAR",
    compartir: "Compartir en WhatsApp",
    yajugaste: "Ya has participado hoy.",
    vuelvemañana: "¡Vuelve mañana para el siguiente reto!",
    nivel0: "¡Brutal! Lo has clavado.",
    nivel1: "¡Casi! Te has quedado muy cerca.",
    nivel2: "Frío, frío... hay que mejorar.",
    nivel3: "¡Ni de lejos! Te has columpiado.",
    wa: (nombre: string, estrellas: string, precio: number, real: number) =>
      `🏷️ BATUT — adivina el precio\n\nProducto: ${nombre}\nMi apuesta: ${precio}€\nPrecio real: ${real}€\n\n${estrellas}\n\n¡Juega tú también! ${URL_WEB}`,
  },
  cat: {
    retodiario: "REPTE DIARI",
    subtitulo: "endevina el preu",
    instruccion: "Mou el slider i prem Apostar",
    tuapuesta: "La teva aposta",
    precioreal: "Preu real",
    apostar: "APOSTAR",
    compartir: "Compartir a WhatsApp",
    yajugaste: "Ja has participat avui.",
    vuelvemañana: "Torna demà per al següent repte!",
    nivel0: "¡Brutal! L'has clavat.",
    nivel1: "Quasi! T'has quedat molt a prop.",
    nivel2: "Fred, fred... cal millorar.",
    nivel3: "Ni de lluny! T'has columpit.",
    wa: (nombre: string, estrellas: string, precio: number, real: number) =>
      `🏷️ BATUT — endevina el preu\n\nProducte: ${nombre}\nLa meva aposta: ${precio}€\nPreu real: ${real}€\n\n${estrellas}\n\nJuga tu també! ${URL_WEB}`,
  },
};
type Lang = "esp" | "cat";

// ── Lógica de feedback ───────────────────────────────────────
function getFeedback(
  apuesta: number,
  real: number,
  t: (typeof T)["esp"]
): { titulo: string; estrellas: string; colorClass: string } {
  const pct = real > 0 ? (Math.abs(apuesta - real) / real) * 100 : 100;
  if (pct <= 5)
    return {
      titulo: t.nivel0,
      estrellas: "⭐⭐⭐⭐⭐",
      colorClass: "text-yellow-300",
    };
  if (pct <= 15)
    return { titulo: t.nivel1, estrellas: "⭐⭐⭐", colorClass: "text-yellow-300" };
  if (pct <= 30)
    return { titulo: t.nivel2, estrellas: "⭐", colorClass: "text-amber-400" };
  return { titulo: t.nivel3, estrellas: "💀", colorClass: "text-red-400" };
}

// ── localStorage ─────────────────────────────────────────────
function getGuardado(): { precio: number; lang: Lang } | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function guardar(precio: number, lang: Lang) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ precio, lang }));
  } catch {}
}

// ─────────────────────────────────────────────────────────────
export default function Game() {
  const guardado = getGuardado();
  const yaParticipo = guardado !== null;

  const [lang, setLang] = useState<Lang>(guardado?.lang ?? "esp");
  const [precio, setPrecio] = useState(yaParticipo ? guardado!.precio : 500);
  const [apostado, setApostado] = useState(yaParticipo);

  const t = T[lang];
  const feedback = getFeedback(precio, PRECIO_REAL, t);
  const porcentaje = (precio / 1000) * 100;

  // Limpia entradas de días anteriores
  useEffect(() => {
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith("batut-") && k !== LS_KEY) localStorage.removeItem(k);
      });
    } catch {}
  }, []);

  const handleSlider = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setPrecio(Number(e.target.value));
    },
    []
  );

  const handleApostar = () => {
    guardar(precio, lang);
    setApostado(true);
  };

  const waText = encodeURIComponent(
    t.wa(NOMBRE, feedback.estrellas, precio, PRECIO_REAL)
  );
  const waUrl = `https://wa.me/?text=${waText}`;

  // Colores de marca
  const BG = "#3D151C";
  const VANILLA = "#FFFECD";
  const CARD_BG = "#2e0f15";

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-start px-4 pt-6 pb-10"
      style={{ backgroundColor: BG }}
    >
      <div className="w-full max-w-sm flex flex-col gap-5">
        {/* ── Header global ── */}
        <div className="flex items-start justify-between">
          <div>
            <h1
              className="text-5xl font-black tracking-tight leading-none"
              style={{ color: VANILLA }}
            >
              BATUT
            </h1>
            <p className="text-sm mt-1 font-medium opacity-70" style={{ color: VANILLA }}>
              {t.subtitulo}
            </p>
          </div>

          {/* Selector de idioma */}
          <div
            className="flex items-center gap-1 mt-1 rounded-full px-1 py-1 border"
            style={{ borderColor: `${VANILLA}40` }}
          >
            {(["esp", "cat"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-150 select-none"
                style={{
                  backgroundColor: lang === l ? VANILLA : "transparent",
                  color: lang === l ? BG : VANILLA,
                  opacity: lang === l ? 1 : 0.6,
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* ── Tarjeta ── */}
        <div
          className="rounded-3xl border overflow-hidden"
          style={{ backgroundColor: CARD_BG, borderColor: `${VANILLA}30` }}
        >
          {/* Etiqueta + fecha */}
          <div className="px-5 pt-5 pb-3 flex items-center justify-between">
            <span
              className="text-xs font-bold tracking-widest opacity-60"
              style={{ color: VANILLA }}
            >
              {t.retodiario}
            </span>
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{
                backgroundColor: `${VANILLA}15`,
                color: VANILLA,
                opacity: 0.7,
              }}
            >
              {new Date().toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>

          {/* Imagen */}
          <div className="px-5">
            <div
              className="relative rounded-2xl aspect-square flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: `${VANILLA}08` }}
            >
              <img
                src={URL_IMAGEN}
                alt={NOMBRE}
                className="w-4/5 h-4/5 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/400x400/3D151C/FFFECD?text=Producto";
                }}
              />
              <span
                className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: `${VANILLA}15`,
                  color: VANILLA,
                  backdropFilter: "blur(6px)",
                }}
              >
                {CATEGORIA}
              </span>
            </div>
          </div>

          {/* Nombre producto */}
          <div className="px-5 pt-4 pb-2">
            <p className="font-bold text-lg leading-snug" style={{ color: VANILLA }}>
              {NOMBRE}
            </p>
            <p className="text-sm mt-0.5 opacity-50" style={{ color: VANILLA }}>
              {DESCRIPCION}
            </p>
          </div>

          {/* Precio grande */}
          <div className="px-5 pb-3">
            <div className="flex items-baseline justify-center py-3">
              <span
                className="text-6xl font-black tabular-nums"
                style={{ color: VANILLA }}
              >
                {precio}
              </span>
              <span
                className="text-2xl font-bold ml-1 opacity-70"
                style={{ color: VANILLA }}
              >
                €
              </span>
            </div>
          </div>

          {/* ── Sin apostar ── */}
          {!apostado && (
            <div className="px-5 pb-6 space-y-5">
              {/* Slider */}
              <div className="space-y-3">
                <div
                  className="flex justify-between text-xs font-medium opacity-50 px-1"
                  style={{ color: VANILLA }}
                >
                  <span>0€</span>
                  <span>500€</span>
                  <span>1.000€</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  step={1}
                  value={precio}
                  onChange={handleSlider}
                  className="w-full appearance-none cursor-pointer"
                  style={{
                    height: "28px",
                    borderRadius: "14px",
                    background: `linear-gradient(to right, ${VANILLA} 0%, ${VANILLA} ${porcentaje}%, rgba(255,254,205,0.15) ${porcentaje}%, rgba(255,254,205,0.15) 100%)`,
                    outline: "none",
                    WebkitAppearance: "none",
                  }}
                />
                <p
                  className="text-xs text-center opacity-40"
                  style={{ color: VANILLA }}
                >
                  {t.instruccion}
                </p>
              </div>

              {/* Botón apostar */}
              <button
                onClick={handleApostar}
                className="w-full font-black text-lg py-5 rounded-3xl tracking-widest active:scale-95 transition-transform duration-100 select-none"
                style={{ backgroundColor: VANILLA, color: BG }}
              >
                {t.apostar}
              </button>
            </div>
          )}

          {/* ── Ya apostó ── */}
          {apostado && (
            <div className="px-5 pb-6 space-y-4">
              {/* Badge anti-trampas */}
              {yaParticipo && (
                <div
                  className="flex items-start gap-2 rounded-2xl px-4 py-3"
                  style={{ backgroundColor: `${VANILLA}12`, border: `1px solid ${VANILLA}25` }}
                >
                  <span className="text-base">🔒</span>
                  <p className="text-xs leading-snug opacity-80" style={{ color: VANILLA }}>
                    {t.yajugaste}{" "}
                    <span className="font-bold opacity-100">{t.vuelvemañana}</span>
                  </p>
                </div>
              )}

              {/* Feedback */}
              <div
                className="rounded-2xl p-5 text-center space-y-2"
                style={{ backgroundColor: `${VANILLA}10` }}
              >
                <p className="text-3xl">{feedback.estrellas}</p>
                <p className={`font-black text-lg ${feedback.colorClass}`}>
                  {feedback.titulo}
                </p>
              </div>

              {/* Comparativa */}
              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-2xl p-4 text-center"
                  style={{ backgroundColor: `${VANILLA}10` }}
                >
                  <p
                    className="text-xs font-medium uppercase tracking-wide mb-1 opacity-50"
                    style={{ color: VANILLA }}
                  >
                    {t.tuapuesta}
                  </p>
                  <p className="text-2xl font-black" style={{ color: VANILLA }}>
                    {precio}€
                  </p>
                </div>
                <div
                  className="rounded-2xl p-4 text-center"
                  style={{ backgroundColor: `${VANILLA}20` }}
                >
                  <p
                    className="text-xs font-medium uppercase tracking-wide mb-1 opacity-70"
                    style={{ color: VANILLA }}
                  >
                    {t.precioreal}
                  </p>
                  <p className="text-2xl font-black" style={{ color: VANILLA }}>
                    {PRECIO_REAL}€
                  </p>
                </div>
              </div>

              {/* Botón WhatsApp */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full font-black text-base py-5 rounded-3xl active:scale-95 transition-transform duration-100 select-none"
                style={{ backgroundColor: "#25D366", color: "#fff" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-white shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                {t.compartir}
              </a>
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <footer className="text-center space-y-1 pb-2">
          <p className="text-xs opacity-40" style={{ color: VANILLA }}>
            Hecho con ⚡ por{" "}
            <span className="font-semibold opacity-70">Joel E.</span>
          </p>
          <a
            href="#"
            className="text-xs underline underline-offset-2 opacity-40 hover:opacity-70 transition-opacity"
            style={{ color: VANILLA }}
          >
            Sígueme en Instagram
          </a>
        </footer>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: ${BG};
          border: 3px solid ${VANILLA};
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: ${BG};
          border: 3px solid ${VANILLA};
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
