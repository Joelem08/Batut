import { useState, useEffect, useCallback } from "react";
import { RETO_HOY } from "@/config/retos";

// ── URL de la web (para compartir) ───────────────────────────
const URL_WEB = "https://batut.replit.app";

// ── Paleta de marca ──────────────────────────────────────────
const CHOCO = "#3D151C";
const VANILLA = "#FFFECD";

// ── Claves localStorage ──────────────────────────────────────
const HOY = new Date().toISOString().slice(0, 10);
const LS_GAME_KEY = `batut-${HOY}`;
const LS_STREAK_KEY = "batut-streak";
const LS_WELCOME_KEY = "batut-welcomed";

// ── Racha ────────────────────────────────────────────────────
interface StreakData {
  lastPlayed: string;
  count: number;
}

function getStreak(): StreakData {
  try {
    const raw = localStorage.getItem(LS_STREAK_KEY);
    return raw ? JSON.parse(raw) : { lastPlayed: "", count: 0 };
  } catch {
    return { lastPlayed: "", count: 0 };
  }
}

function computeStreak(current: StreakData): number {
  if (!current.lastPlayed) return 1;
  const last = new Date(current.lastPlayed);
  const today = new Date(HOY);
  const diffDays = Math.round(
    (today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays === 0) return current.count;
  if (diffDays <= 2) return current.count + 1;
  return 1;
}

function saveStreak(newCount: number) {
  try {
    localStorage.setItem(
      LS_STREAK_KEY,
      JSON.stringify({ lastPlayed: HOY, count: newCount })
    );
  } catch {}
}

// ── Partida guardada ─────────────────────────────────────────
function getGuardado(): { precio: number; lang: Lang } | null {
  try {
    const raw = localStorage.getItem(LS_GAME_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function guardar(precio: number, lang: Lang) {
  try {
    localStorage.setItem(LS_GAME_KEY, JSON.stringify({ precio, lang }));
  } catch {}
}

// ── Bienvenida ───────────────────────────────────────────────
function hasSeenWelcome(): boolean {
  try {
    return localStorage.getItem(LS_WELCOME_KEY) === "1";
  } catch {
    return false;
  }
}
function markWelcomeSeen() {
  try {
    localStorage.setItem(LS_WELCOME_KEY, "1");
  } catch {}
}

// ── Traducciones (100% de la UI) ─────────────────────────────
const T = {
  esp: {
    retodiario: "RETO DIARIO",
    subtitulo: "adivina el precio",
    margenAviso: "Tienes un 15% de margen de error",
    instruccion: "Mueve el slider y pulsa Apostar",
    tuapuesta: "Tu apuesta",
    precioreal: "Precio real",
    apostar: "APOSTAR",
    compartir: "Compartir en WhatsApp",
    yajugaste: "Ya has participado hoy.",
    vuelvemañana: "Vuelve mañana para el siguiente reto.",
    racha: "Racha",
    porqueTitle: "Por que cuesta esto?",
    jugar: "A JUGAR!",
    cerrar: "Cerrar",
    footer: "Hecho con ❤️ por Joel E.",
    footerIG: "Instagram (@tu_usuario) (Proximamente)",
    infoTexto:
      "Este proyecto es un juego creado sin animo de lucro. No pretende ser una copia de ninguna marca, esta hecho con amor para jugar y disfrutar.",
    infoDedicatoria: "Dedicado a mi madre, que me apoya en todo.",
    nivel0: "Increible! Lo has clavado.",
    nivel1: "Casi! Muy cerca.",
    nivel2: "Uf, un poco lejos...",
    nivel3: "Ni de broma!",
    wa: (estrellas: string, racha: number) => {
      const n = [...estrellas].filter((c) => c === "⭐").length;
      const s = n > 0 ? `${n} estrellas` : "0 estrellas";
      return `He sacado ${s} en BATUT! Llevo una racha de ${racha} dias! Adivina tu el precio de hoy aqui: ${URL_WEB}`;
    },
  },
  cat: {
    retodiario: "REPTE DIARI",
    subtitulo: "endevina el preu",
    margenAviso: "Tens un 15% de marge d'error",
    instruccion: "Mou el slider i prem Apostar",
    tuapuesta: "La teva aposta",
    precioreal: "Preu real",
    apostar: "APOSTAR",
    compartir: "Compartir a WhatsApp",
    yajugaste: "Ja has participat avui.",
    vuelvemañana: "Torna dema per al seguent repte.",
    racha: "Ratxa",
    porqueTitle: "Per que costa aixo?",
    jugar: "A JUGAR!",
    cerrar: "Tancar",
    footer: "Fet amb ❤️ per Joel E.",
    footerIG: "Instagram (@tu_usuario) (Proximament)",
    infoTexto:
      "Aquest projecte es un joc creat sense anim de lucre. No preten ser una copia de cap marca, esta fet amb amor per jugar i gaudir.",
    infoDedicatoria: "Dedicat a la meva mare, que em recolza en tot.",
    nivel0: "Increible! L'has clavat.",
    nivel1: "Quasi! Molt a prop.",
    nivel2: "Uf, una mica lluny...",
    nivel3: "Ni de broma!",
    wa: (estrellas: string, racha: number) => {
      const n = [...estrellas].filter((c) => c === "⭐").length;
      const s = n > 0 ? `${n} estrelles` : "0 estrelles";
      return `He tret ${s} a BATUT! Porto una ratxa de ${racha} dies! Endevina tu el preu d'avui aqui: ${URL_WEB}`;
    },
  },
};
type Lang = "esp" | "cat";

// ── Feedback (margen de victoria: 15%) ───────────────────────
function getFeedback(
  apuesta: number,
  real: number,
  t: (typeof T)["esp"]
): { titulo: string; estrellas: string } {
  const pct = real > 0 ? (Math.abs(apuesta - real) / real) * 100 : 100;
  if (pct <= 15) return { titulo: t.nivel0, estrellas: "⭐⭐⭐⭐⭐" };
  if (pct <= 25) return { titulo: t.nivel1, estrellas: "⭐⭐⭐" };
  if (pct <= 40) return { titulo: t.nivel2, estrellas: "⭐" };
  return { titulo: t.nivel3, estrellas: "💀" };
}

// ── Popup de bienvenida ───────────────────────────────────────
function WelcomePopup({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ backgroundColor: "rgba(61,21,28,0.55)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-xs rounded-3xl p-8 flex flex-col items-center gap-5 border"
        style={{ backgroundColor: VANILLA, borderColor: `${CHOCO}20` }}
      >
        <h2
          className="leading-none"
          style={{
            color: CHOCO,
            fontFamily: "'Anton', 'Impact', sans-serif",
            fontSize: "3rem",
            letterSpacing: "0.01em",
          }}
        >
          BATUT!
        </h2>
        <div className="text-center space-y-3">
          <p className="text-base font-bold leading-snug" style={{ color: CHOCO }}>
            Adivinaras el precio real?
            <br />
            <span className="font-normal opacity-70 text-sm">Un intento al dia.</span>
          </p>
          <div className="w-full border-t" style={{ borderColor: `${CHOCO}15` }} />
          <p className="text-base font-bold leading-snug" style={{ color: CHOCO }}>
            Endevinaras el preu real?
            <br />
            <span className="font-normal opacity-70 text-sm">Un intent al dia.</span>
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full font-black text-lg py-4 rounded-2xl tracking-widest active:scale-95 transition-transform duration-100 select-none"
          style={{
            backgroundColor: CHOCO,
            color: VANILLA,
            fontFamily: "'Anton', 'Impact', sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          A JUGAR!
        </button>
      </div>
    </div>
  );
}

// ── Modal de información ──────────────────────────────────────
function InfoModal({ t, onClose }: { t: (typeof T)["esp"]; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ backgroundColor: "rgba(61,21,28,0.55)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xs rounded-3xl p-7 flex flex-col gap-5 border"
        style={{ backgroundColor: VANILLA, borderColor: `${CHOCO}20` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2"
            style={{ borderColor: CHOCO }}
          >
            <span className="font-black text-base" style={{ color: CHOCO }}>i</span>
          </div>
          <h3
            className="font-black text-lg leading-tight"
            style={{
              color: CHOCO,
              fontFamily: "'Anton', 'Impact', sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            BATUT!
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: CHOCO, opacity: 0.8 }}>
          {t.infoTexto}
        </p>
        <p
          className="text-sm font-semibold text-center pt-1 border-t"
          style={{ color: CHOCO, opacity: 0.7, borderColor: `${CHOCO}15` }}
        >
          {t.infoDedicatoria} ❤️
        </p>
        <button
          onClick={onClose}
          className="w-full font-bold text-sm py-3 rounded-2xl tracking-wide active:scale-95 transition-transform duration-100 select-none border"
          style={{ backgroundColor: "transparent", color: CHOCO, borderColor: `${CHOCO}30` }}
        >
          {t.cerrar}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
export default function Game() {
  const guardado = getGuardado();

  // ── CONTROL ANTI-TRAMPAS ──────────────────────────────────
  const yaParticipo = guardado !== null;
  // ─────────────────────────────────────────────────────────

  const [lang, setLang] = useState<Lang>(guardado?.lang ?? "cat");
  const [precio, setPrecio] = useState(guardado?.precio ?? 500);
  const [apostado, setApostado] = useState(yaParticipo);
  const [racha, setRacha] = useState(computeStreak(getStreak()));
  const [showWelcome, setShowWelcome] = useState(!hasSeenWelcome());
  const [showInfo, setShowInfo] = useState(false);

  const t = T[lang];

  const {
    nombreEsp, nombreCat,
    descripcionEsp, descripcionCat,
    categoriaEsp, categoriaCat,
    precioReal, urlImagen,
    explicacionEsp, explicacionCat,
  } = RETO_HOY;

  const nombre      = lang === "cat" ? nombreCat      : nombreEsp;
  const descripcion = lang === "cat" ? descripcionCat : descripcionEsp;
  const categoria   = lang === "cat" ? categoriaCat   : categoriaEsp;
  const explicacion = lang === "cat" ? explicacionCat : explicacionEsp;

  const feedback   = getFeedback(precio, precioReal, t);
  const porcentaje = (precio / 1000) * 100;

  useEffect(() => {
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith("batut-2") && k !== LS_GAME_KEY) localStorage.removeItem(k);
      });
    } catch {}
  }, []);

  const handleSlider = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setPrecio(Number(e.target.value)),
    []
  );

  const handleApostar = () => {
    const newRacha = computeStreak(getStreak());
    saveStreak(newRacha);
    setRacha(newRacha);
    guardar(precio, lang);
    setApostado(true);
  };

  const handleCloseWelcome = () => {
    markWelcomeSeen();
    setShowWelcome(false);
  };

  const waUrl = `https://wa.me/?text=${encodeURIComponent(t.wa(feedback.estrellas, racha).replace(URL_WEB, typeof window !== "undefined" ? window.location.href.split("?")[0].replace(/\/$/, "") : URL_WEB))}`;

  return (
    <>
      {showWelcome && <WelcomePopup onClose={handleCloseWelcome} />}
      {showInfo    && <InfoModal t={t} onClose={() => setShowInfo(false)} />}

      <div
        className="min-h-screen w-full flex flex-col items-center justify-start px-4 pt-6 pb-10"
        style={{
          backgroundColor: VANILLA,
          backgroundImage: `
            radial-gradient(circle, rgba(61,21,28,0.22) 1px, transparent 1px),
            radial-gradient(circle, rgba(61,21,28,0.17) 1.5px, transparent 1.5px),
            radial-gradient(circle, rgba(61,21,28,0.13) 1px, transparent 1px),
            radial-gradient(circle, rgba(61,21,28,0.11) 1px, transparent 1px)
          `,
          backgroundSize: "97px 103px, 149px 151px, 211px 199px, 67px 71px",
          backgroundPosition: "0 0, 37px 53px, 71px 19px, 13px 83px",
        }}
      >
        <div className="w-full max-w-sm flex flex-col gap-5">

          {/* ── Header ── */}
          <div className="flex items-start justify-between">
            <div>
              <h1
                className="leading-none"
                style={{
                  color: CHOCO,
                  fontFamily: "'Anton', 'Impact', sans-serif",
                  fontSize: "3.6rem",
                  letterSpacing: "0.01em",
                }}
              >
                BATUT!
              </h1>
              <p className="text-sm mt-0.5 font-medium" style={{ color: CHOCO, opacity: 0.55 }}>
                {t.subtitulo}
              </p>
            </div>

            <div className="flex items-center gap-2 mt-1">
              {/* Botón info */}
              <button
                onClick={() => setShowInfo(true)}
                className="w-8 h-8 rounded-full flex items-center justify-center border-2 active:scale-90 transition-transform duration-100 select-none shrink-0"
                style={{ borderColor: `${CHOCO}35` }}
                aria-label="Informació"
              >
                <span className="font-black text-sm leading-none" style={{ color: CHOCO, opacity: 0.5 }}>
                  i
                </span>
              </button>

              {/* Selector de idioma */}
              <div
                className="flex items-center gap-1 rounded-full px-1 py-1 border"
                style={{ borderColor: `${CHOCO}35` }}
              >
                {(["esp", "cat"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    translate="no"
                    className="text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-150 select-none"
                    style={{
                      backgroundColor: lang === l ? CHOCO : "transparent",
                      color:           lang === l ? VANILLA : CHOCO,
                      opacity:         lang === l ? 1 : 0.45,
                    }}
                  >
                    {l === "esp" ? "ESP" : "CAT"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Tarjeta ── */}
          <div
            className="rounded-3xl border overflow-hidden"
            style={{
              backgroundColor: "transparent",
              borderColor: `${CHOCO}18`,
              boxShadow: `0 1px 8px rgba(61,21,28,0.08)`,
            }}
          >
            {/* Etiqueta + fecha */}
            <div className="px-5 pt-5 pb-2 flex items-center justify-between">
              <span
                className="text-xs font-bold tracking-widest"
                style={{ color: CHOCO, opacity: 0.45 }}
              >
                {t.retodiario}
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full font-medium border"
                style={{ color: CHOCO, borderColor: `${CHOCO}20`, opacity: 0.6 }}
              >
                {new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short" })}
              </span>
            </div>

            {/* Aviso margen — encima de la imagen */}
            <div className="px-5 pb-3">
              <p
                className="text-xs text-center font-medium"
                style={{ color: CHOCO, opacity: 0.45 }}
              >
                {t.margenAviso}
              </p>
            </div>

            {/* Imagen */}
            <div className="px-5">
              <div
                className="relative rounded-2xl aspect-square flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: `${CHOCO}06` }}
              >
                <img
                  src={urlImagen}
                  alt={nombre}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://placehold.co/400x400/FFFECD/3D151C?text=Producto";
                  }}
                />
                <span
                  className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full font-medium border"
                  style={{
                    backgroundColor: `${VANILLA}dd`,
                    color: CHOCO,
                    borderColor: `${CHOCO}15`,
                    backdropFilter: "blur(6px)",
                  }}
                >
                  {categoria}
                </span>
              </div>
            </div>

            {/* Nombre */}
            <div className="px-5 pt-4 pb-2">
              <p className="font-bold text-lg leading-snug" style={{ color: CHOCO }}>
                {nombre}
              </p>
              <p className="text-sm mt-0.5" style={{ color: CHOCO, opacity: 0.45 }}>
                {descripcion}
              </p>
            </div>

            {/* Precio grande */}
            <div className="px-5 pb-3">
              <div className="flex items-baseline justify-center py-3">
                <span className="text-6xl font-black tabular-nums" style={{ color: CHOCO }}>
                  {precio}
                </span>
                <span className="text-2xl font-bold ml-1" style={{ color: CHOCO, opacity: 0.5 }}>
                  €
                </span>
              </div>
            </div>

            {/* ── Sin apostar ── */}
            {!apostado && (
              <div className="px-5 pb-6 space-y-5">
                <div className="space-y-3">
                  <div
                    className="flex justify-between text-xs font-medium px-1"
                    style={{ color: CHOCO, opacity: 0.45 }}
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
                      background: `linear-gradient(to right, ${CHOCO} 0%, ${CHOCO} ${porcentaje}%, rgba(61,21,28,0.12) ${porcentaje}%, rgba(61,21,28,0.12) 100%)`,
                      outline: "none",
                      WebkitAppearance: "none",
                    }}
                  />
                  <p className="text-xs text-center" style={{ color: CHOCO, opacity: 0.35 }}>
                    {t.instruccion}
                  </p>
                </div>

                <button
                  onClick={handleApostar}
                  className="w-full font-black text-lg py-5 rounded-3xl tracking-widest active:scale-95 transition-transform duration-100 select-none"
                  style={{ backgroundColor: CHOCO, color: VANILLA }}
                >
                  {t.apostar}
                </button>
              </div>
            )}

            {/* ── Ya apostó ── */}
            {apostado && (
              <div className="px-5 pb-6 space-y-4">
                {yaParticipo && (
                  <div
                    className="flex items-start gap-2 rounded-2xl px-4 py-3 border"
                    style={{ borderColor: `${CHOCO}18`, backgroundColor: `${CHOCO}07` }}
                  >
                    <span className="text-base">🔒</span>
                    <p className="text-xs leading-snug" style={{ color: CHOCO, opacity: 0.7 }}>
                      {t.yajugaste}{" "}
                      <span className="font-bold">{t.vuelvemañana}</span>
                    </p>
                  </div>
                )}

                {/* Feedback */}
                <div
                  className="rounded-2xl p-5 text-center space-y-2 border"
                  style={{ backgroundColor: `${CHOCO}06`, borderColor: `${CHOCO}12` }}
                >
                  <p className="text-3xl">{feedback.estrellas}</p>
                  <p className="font-black text-lg" style={{ color: CHOCO }}>
                    {feedback.titulo}
                  </p>
                </div>

                {/* Racha */}
                <div
                  className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 border"
                  style={{ backgroundColor: `${CHOCO}06`, borderColor: `${CHOCO}12` }}
                >
                  <span className="text-xl">🔥</span>
                  <p className="text-sm font-bold" style={{ color: CHOCO }}>
                    {t.racha}: {racha}
                  </p>
                </div>

                {/* Comparativa */}
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-2xl p-4 text-center border"
                    style={{ backgroundColor: `${CHOCO}05`, borderColor: `${CHOCO}12` }}
                  >
                    <p
                      className="text-xs font-medium uppercase tracking-wide mb-1"
                      style={{ color: CHOCO, opacity: 0.45 }}
                    >
                      {t.tuapuesta}
                    </p>
                    <p className="text-2xl font-black" style={{ color: CHOCO }}>{precio}€</p>
                  </div>
                  <div
                    className="rounded-2xl p-4 text-center border"
                    style={{ backgroundColor: `${CHOCO}12`, borderColor: `${CHOCO}20` }}
                  >
                    <p
                      className="text-xs font-medium uppercase tracking-wide mb-1"
                      style={{ color: CHOCO, opacity: 0.6 }}
                    >
                      {t.precioreal}
                    </p>
                    <p className="text-2xl font-black" style={{ color: CHOCO }}>{precioReal}€</p>
                  </div>
                </div>

                {/* Por que cuesta esto */}
                <div
                  className="rounded-2xl px-4 py-4 border space-y-1.5"
                  style={{ backgroundColor: `${CHOCO}05`, borderColor: `${CHOCO}12` }}
                >
                  <p
                    className="text-xs font-black uppercase tracking-widest"
                    style={{ color: CHOCO, opacity: 0.5 }}
                  >
                    {t.porqueTitle}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: CHOCO, opacity: 0.75 }}>
                    {explicacion}
                  </p>
                </div>

                {/* Botón WhatsApp */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full font-black text-base py-5 rounded-3xl active:scale-95 transition-transform duration-100 select-none"
                  style={{ backgroundColor: "#25D366", color: "#fff" }}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                  </svg>
                  {t.compartir}
                </a>
              </div>
            )}
          </div>

          {/* ── Footer ── */}
          <footer className="text-center space-y-1 pb-2">
            {!apostado && racha > 0 && (
              <p className="text-xs font-semibold mb-2" style={{ color: CHOCO, opacity: 0.45 }}>
                {t.racha}: {racha} 🔥
              </p>
            )}
            <p className="text-xs" style={{ color: CHOCO, opacity: 0.4 }}>
              {t.footer} ❤️
            </p>
            <a
              href="#"
              className="text-xs underline underline-offset-2 hover:opacity-70 transition-opacity"
              style={{ color: CHOCO, opacity: 0.4 }}
            >
              {t.footerIG}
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
            background: ${VANILLA};
            border: 3px solid ${CHOCO};
            box-shadow: 0 2px 10px rgba(61,21,28,0.25);
            cursor: pointer;
          }
          input[type="range"]::-moz-range-thumb {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: ${VANILLA};
            border: 3px solid ${CHOCO};
            box-shadow: 0 2px 10px rgba(61,21,28,0.25);
            cursor: pointer;
          }
        `}</style>
      </div>
    </>
  );
}
