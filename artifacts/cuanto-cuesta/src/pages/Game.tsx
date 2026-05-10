import { useState, useCallback } from "react";

const PRECIO_REAL = 249;

const PRODUCTO = {
  nombre: "AirPods Pro (2ª Gen)",
  descripcion: "Apple — Cancelación activa de ruido",
  imagen: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQTQ3?wid=532&hei=532&fmt=png-alpha&.v=1660803972361",
  categoria: "Tecnología",
};

function getFeedback(diff: number): { emoji: string; titulo: string; mensaje: string; color: string } {
  if (diff === 0) return { emoji: "🎯", titulo: "¡EXACTO!", mensaje: "¡Precio perfecto! Eres increíble.", color: "text-emerald-600" };
  if (diff <= 5) return { emoji: "🔥", titulo: "¡CASI EXACTO!", mensaje: `A solo ${diff}€ del precio real. ¡Increíble!`, color: "text-emerald-600" };
  if (diff <= 20) return { emoji: "⚡️", titulo: "¡MUY CERCA!", mensaje: `Te has quedado a ${diff}€. ¡Casi lo tenías!`, color: "text-emerald-500" };
  if (diff <= 50) return { emoji: "👍", titulo: "BASTANTE BIEN", mensaje: `Diferencia de ${diff}€. Buen instinto.`, color: "text-amber-500" };
  if (diff <= 100) return { emoji: "😅", titulo: "NO ESTÁ MAL", mensaje: `Te has alejado ${diff}€. Sigue intentándolo.`, color: "text-orange-500" };
  return { emoji: "💸", titulo: "¡AY, AY, AY!", mensaje: `Diferencia de ${diff}€. Hoy no es tu día.`, color: "text-red-500" };
}

export default function Game() {
  const [precio, setPrecio] = useState(500);
  const [apostado, setApostado] = useState(false);
  const [intentos, setIntentos] = useState(1);

  const diff = Math.abs(precio - PRECIO_REAL);
  const feedback = getFeedback(diff);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPrecio(Number(e.target.value));
  }, []);

  const handleApostar = () => {
    setApostado(true);
  };

  const handleReintentar = () => {
    setApostado(false);
    setIntentos((i) => i + 1);
    setPrecio(500);
  };

  const whatsappText = encodeURIComponent(
    `🎯 ¿Cuánto cuesta?\n\nProducto: ${PRODUCTO.nombre}\nPrecio real: ${PRECIO_REAL}€\nMi apuesta: ${precio}€\nDiferencia: ${diff}€\n\n${feedback.emoji} ${feedback.titulo}\n\n¡Juega tú también!`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  const porcentaje = (precio / 1000) * 100;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 py-8" style={{ backgroundColor: "#f3f4f6" }}>
      <div className="w-full max-w-sm">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <div className="px-6 pt-6 pb-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">Reto Diario</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-medium">
                {new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short" })}
              </span>
            </div>
            <h1 className="text-2xl font-black text-gray-900 leading-tight">¿Cuánto cuesta?</h1>
            <p className="text-sm text-gray-400 mt-1">Adivina el precio exacto</p>
          </div>

          <div className="px-6">
            <div className="relative rounded-2xl overflow-hidden bg-gray-50 aspect-square flex items-center justify-center">
              <img
                src={PRODUCTO.imagen}
                alt={PRODUCTO.nombre}
                className="w-4/5 h-4/5 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.co/400x400/f3f4f6/9ca3af?text=Producto";
                }}
              />
              <span className="absolute top-3 left-3 text-xs bg-white/80 backdrop-blur-sm text-gray-600 px-2.5 py-1 rounded-full font-medium shadow-sm">
                {PRODUCTO.categoria}
              </span>
            </div>
          </div>

          <div className="px-6 pt-4 pb-2">
            <p className="font-bold text-gray-900 text-lg leading-snug">{PRODUCTO.nombre}</p>
            <p className="text-sm text-gray-400 mt-0.5">{PRODUCTO.descripcion}</p>
          </div>

          <div className="px-6 pb-4">
            <div className="flex items-baseline justify-center py-3">
              <span className="text-6xl font-black text-emerald-500 tabular-nums transition-all duration-75">
                {precio}
              </span>
              <span className="text-2xl font-bold text-emerald-400 ml-1">€</span>
            </div>
          </div>

          {!apostado ? (
            <div className="px-6 pb-6 space-y-5">
              <div className="space-y-3">
                <div className="flex justify-between text-xs text-gray-400 font-medium px-1">
                  <span>0€</span>
                  <span>500€</span>
                  <span>1.000€</span>
                </div>
                <div className="relative">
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
                      background: `linear-gradient(to right, #10b981 0%, #10b981 ${porcentaje}%, #e5e7eb ${porcentaje}%, #e5e7eb 100%)`,
                      outline: "none",
                      WebkitAppearance: "none",
                    }}
                  />
                </div>
              </div>

              <button
                onClick={handleApostar}
                className="w-full bg-gray-900 text-white font-black text-lg py-5 rounded-2xl tracking-wide active:scale-95 transition-transform duration-100 select-none"
              >
                APOSTAR
              </button>
            </div>
          ) : (
            <div className="px-6 pb-6 space-y-5">
              <div className="bg-gray-50 rounded-2xl p-5 text-center space-y-2">
                <p className="text-4xl">{feedback.emoji}</p>
                <p className={`font-black text-xl ${feedback.color}`}>{feedback.titulo}</p>
                <p className="text-sm text-gray-500">{feedback.mensaje}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-2xl p-4 text-center">
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Tu apuesta</p>
                  <p className="text-2xl font-black text-gray-700">{precio}€</p>
                </div>
                <div className="bg-emerald-50 rounded-2xl p-4 text-center">
                  <p className="text-xs text-emerald-500 font-medium uppercase tracking-wide mb-1">Precio real</p>
                  <p className="text-2xl font-black text-emerald-600">{PRECIO_REAL}€</p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-emerald-500 text-white font-black text-base py-5 rounded-2xl active:scale-95 transition-transform duration-100 select-none"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                Compartir en WhatsApp
              </a>

              <button
                onClick={handleReintentar}
                className="w-full bg-gray-100 text-gray-700 font-bold text-base py-4 rounded-2xl active:scale-95 transition-transform duration-100 select-none"
              >
                Volver a intentarlo
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          Intento #{intentos} · Reto de hoy
        </p>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: white;
          border: 3px solid #10b981;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: white;
          border: 3px solid #10b981;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
