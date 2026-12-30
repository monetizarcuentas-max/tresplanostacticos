import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal, Clock, CheckCircle2, TrendingUp } from 'lucide-react';

interface CarouselSlide {
  id: number;
  label: string;
  bottomText: string;
  renderVisual: () => React.ReactNode;
}

const slides: CarouselSlide[] = [
  {
    id: 1,
    label: '01 · Sistema Plug & Play',
    bottomText: 'Arma tus campañas de web y WhatsApp en 45 minutos sin adivinar.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col items-center justify-center p-3.5 sm:p-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.22),transparent_65%)]"
        />
        <p className="text-lg sm:text-xl font-extrabold text-white text-center leading-tight mb-2 sm:mb-3 relative z-10 text-balance">
          De 0 a campaña activa en 45 min
        </p>
        <div className="relative w-full h-28 sm:h-36 flex items-center justify-center">
          <img
            src="/assets/aistudio/mockup_plano_1_372c48c8.webp"
            alt="Plano 01"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-20 sm:w-24 -rotate-12 -mr-4 drop-shadow-[0_14px_20px_rgba(0,0,0,0.8)]"
          />
          <img
            src="/assets/aistudio/mockup_plano_2_70d8de03.webp"
            alt="Plano 02"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-24 sm:w-28 z-10 -translate-y-1.5 drop-shadow-[0_18px_24px_rgba(0,0,0,0.9)]"
          />
          <img
            src="/assets/aistudio/mockup_plano_3_dab7ee0a.webp"
            alt="Plano 03"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-20 sm:w-24 rotate-12 -ml-4 drop-shadow-[0_14px_20px_rgba(0,0,0,0.8)]"
          />
        </div>
      </div>
    ),
  },
  {
    id: 2,
    label: '02 · Error común en 24 hs',
    bottomText: 'Apagar por un mal día reinicia el algoritmo y quema tu dinero.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col justify-center gap-2.5 p-3.5 sm:p-4 overflow-hidden">
        <p className="text-base sm:text-lg font-extrabold text-white leading-snug text-balance">
          El momento exacto donde la mayoría apaga antes de tiempo
        </p>

        <div className="relative bg-[#020B18] border border-slate-800 rounded-xl p-2.5 sm:p-3">
          <svg viewBox="0 0 280 120" className="w-full h-24 sm:h-28 overflow-visible" aria-hidden="true">
            <line x1="0" y1="30" x2="280" y2="30" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
            <line x1="0" y1="65" x2="280" y2="65" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
            <line x1="0" y1="100" x2="280" y2="100" stroke="rgba(148,163,184,0.12)" />

            <path
              d="M 12 84 C 48 80, 72 95, 102 92 C 135 88, 165 55, 205 38 C 235 26, 255 18, 268 14"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              opacity="0.7"
            />
            <path
              d="M 12 84 C 48 80, 72 95, 102 92"
              fill="none"
              stroke="#F43F5E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="102" cy="92" r="6" fill="#F43F5E" />
            <circle cx="102" cy="92" r="11" fill="rgba(244,63,94,0.28)" />

            <text x="86" y="75" fill="#FDA4AF" fontSize="10" fontWeight="700">
              Mal día → Apagas
            </text>
            <text x="172" y="22" fill="#7DD3FC" fontSize="10" fontWeight="700">
              Escala real (96 hs)
            </text>
          </svg>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    label: '03 · Cómo funciona',
    bottomText: 'Sigues los 3 pasos al lado de tu Administrador de Anuncios.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col justify-center p-4 sm:p-5 gap-2.5">
        <p className="text-lg font-extrabold text-white mb-1 text-balance">
          3 pasos sin vueltas para activar hoy
        </p>

        <div className="bg-[#061529] border border-[#1E3A8A] rounded-lg px-3.5 py-2.5 flex items-center gap-3">
          <span className="font-['JetBrains_Mono',monospace] text-sm font-extrabold text-[#38BDF8] shrink-0">
            01
          </span>
          <span className="text-sm font-semibold text-slate-100 leading-snug">
            Copias la estructura ABO (Presupuesto por Conjunto de Anuncios)
          </span>
        </div>

        <div className="bg-[#061529] border border-[#1E3A8A] rounded-lg px-3.5 py-2.5 flex items-center gap-3">
          <span className="font-['JetBrains_Mono',monospace] text-sm font-extrabold text-[#A855F7] shrink-0">
            02
          </span>
          <span className="text-sm font-semibold text-slate-100 leading-snug">
            Cargas 4 ángulos distintos con ejemplos reales
          </span>
        </div>

        <div className="bg-[#061529] border border-[#38BDF8]/40 rounded-lg px-3.5 py-2.5 flex items-center gap-3">
          <span className="font-['JetBrains_Mono',monospace] text-sm font-extrabold text-emerald-400 shrink-0">
            03
          </span>
          <span className="text-sm font-semibold text-slate-100 leading-snug">
            Decides con el semáforo de KPIs (Indicadores Clave de Rendimiento) a las 96 h
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    label: '04 · Por dentro',
    bottomText: 'Hoja real del Plano 03: sabes qué apagar y qué escalar en 2 minutos.',
    renderVisual: () => (
      <div className="relative flex-1 p-3.5 sm:p-4 flex flex-col justify-center overflow-hidden">
        <div className="relative w-full rounded-xl border border-[#1E3A8A] bg-[#020B18] p-3 shadow-lg overflow-hidden select-none space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-['JetBrains_Mono',monospace] text-[11px] font-bold text-[#38BDF8]">
              PLANO 03 · SEMÁFORO DE DECISIÓN
            </span>
            <span className="font-['JetBrains_Mono',monospace] text-[10px] text-slate-400">
              CBO (Presupuesto de Campaña)
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="rounded-lg bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-1.5 flex items-center justify-between">
              <span className="font-bold text-emerald-300">VERDE · Escalar</span>
              <span className="text-slate-200 font-medium">Regla +2% diario / +15% c/48h</span>
            </div>
            <div className="rounded-lg bg-amber-950/60 border border-amber-500/40 px-2.5 py-1.5 flex items-center justify-between">
              <span className="font-bold text-amber-300">ÁMBAR · Ajustar</span>
              <span className="text-slate-200 font-medium">Podar 1–2 anuncios sin ventas</span>
            </div>
            <div className="rounded-lg bg-rose-950/60 border border-rose-500/40 px-2.5 py-1.5 flex items-center justify-between">
              <span className="font-bold text-rose-300">ROJO · Pausar</span>
              <span className="text-slate-200 font-medium">Supera CPA límite tras 96 h</span>
            </div>
          </div>

          <div className="pt-1 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Control semanal: 15 min</span>
            <span className="text-[#38BDF8] font-semibold">Sin adivinanzas</span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center -rotate-12 z-20"
          >
            <span className="font-['JetBrains_Mono',monospace] text-[10px] sm:text-xs font-extrabold tracking-widest uppercase text-white/30 border border-white/25 bg-[#000B18]/45 px-2.5 py-1 rounded backdrop-blur-[1px]">
              MUESTRA · SINERGIA DIGITAL
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    label: '05 · Lo que frena',
    bottomText: 'No necesitas un curso largo para montar anuncios que vendan.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col justify-center p-5 gap-3">
        <p className="text-lg font-extrabold text-white text-center text-balance">
          ¿Qué te frena hoy?
        </p>

        <div className="grid grid-cols-2 gap-3 items-stretch">
          <div className="rounded-xl bg-slate-900/80 border border-slate-700 p-3.5 flex flex-col items-center justify-center text-center opacity-80">
            <Clock className="w-7 h-7 text-slate-400 mb-2" />
            <span className="text-xl font-extrabold text-slate-300 tabular-nums">14+ hs</span>
            <span className="text-sm text-slate-400 mt-1 leading-snug">
              De videos teóricos y relleno
            </span>
          </div>

          <div className="rounded-xl bg-gradient-to-b from-[#0C254A] to-[#061529] border border-[#38BDF8] p-3.5 flex flex-col items-center justify-center text-center shadow-[0_0_24px_-8px_rgba(56,189,248,0.5)]">
            <CheckCircle2 className="w-7 h-7 text-[#38BDF8] mb-2" />
            <span className="text-xl font-extrabold text-white tabular-nums">45 min</span>
            <span className="text-sm text-slate-100 font-semibold mt-1 leading-snug">
              Con 3 Planos listos para copiar
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    label: '06 · Todo lo que incluye',
    bottomText: '3 Planos PDF + Guiones WhatsApp/IG + Calculadora Margen Real.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(168,85,247,0.2),transparent_70%)]"
        />
        <p className="text-base font-extrabold text-white text-center mb-3 relative z-10">
          5 piezas listas por $27 USD
        </p>
        <div className="relative w-full h-44 flex items-center justify-center">
          <img
            src="/assets/aistudio/mockup_plano_1_372c48c8.webp"
            alt="Plano 01"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-20 -rotate-12 -mr-4 drop-shadow-xl"
          />
          <img
            src="/assets/aistudio/mockup_plano_2_70d8de03.webp"
            alt="Plano 02"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-22 -translate-y-3 -mr-4 z-10 drop-shadow-xl"
          />
          <img
            src="/assets/aistudio/mockup_plano_3_dab7ee0a.webp"
            alt="Plano 03"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-20 rotate-6 -mr-2 drop-shadow-xl"
          />
          <img
            src="/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp"
            alt="Bonus 1 Guiones"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-20 -rotate-3 translate-y-3 z-20 -mr-4 drop-shadow-2xl"
          />
          <img
            src="/assets/aistudio/mockup_calculadora_blanca_afd39669.webp"
            alt="Bonus 2 Calculadora Margen Real"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-28 rotate-3 translate-y-2 z-30 drop-shadow-2xl"
          />
        </div>
      </div>
    ),
  },
  {
    id: 7,
    label: '07 · El resultado',
    bottomText: 'Captura real del Administrador de Anuncios: ROAS (retorno sobre la inversión) 12,92 y 47 compras iniciadas.',
    renderVisual: () => (
      <div className="relative flex-1 flex flex-col justify-center p-4">
        <div className="bg-[#061529] border border-[#38BDF8]/40 rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-sm font-bold text-white truncate">Administrador de Anuncios</span>
            </div>
            <span className="font-['JetBrains_Mono',monospace] text-[11px] font-bold text-emerald-400 shrink-0">
              VERIFICADO
            </span>
          </div>

          <div className="bg-white rounded-lg p-2 border border-slate-200 shadow-inner overflow-hidden">
            <img
              src="/assets/aistudio/captura_mates_compras_19ca6c36.webp"
              alt="Captura real del Administrador de Anuncios con ROAS de 12,92 y 47 compras iniciadas"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-contain select-none pointer-events-none"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-300 border-t border-slate-800 pt-2">
            <span>ROAS: <strong className="text-[#38BDF8] tabular-nums">12,92</strong></span>
            <span>Inicios: <strong className="text-white tabular-nums">47</strong></span>
            <span className="text-emerald-400 font-bold">Cuenta real</span>
          </div>
        </div>
      </div>
    ),
  },
];

export const FunnelCarouselSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveIndex(clamped);
    }
  };

  return (
    <section id="carrusel" className="py-14 md:py-20 bg-[#041022] text-white border-b border-slate-800/80 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-[#38BDF8] block mb-1.5">
              Recorrido visual en 7 láminas
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              Mira cómo funciona el sistema por dentro
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200">
              <MoveHorizontal className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <span>Desliza para ver las 7 imágenes</span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Imagen anterior"
                className="w-10 h-10 rounded-lg bg-[#061529] border border-[#1E3A8A] text-white hover:border-[#38BDF8] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === slides.length - 1}
                aria-label="Imagen siguiente"
                className="w-10 h-10 rounded-lg bg-[#061529] border border-[#1E3A8A] text-white hover:border-[#38BDF8] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 touch-pan-x"
        >
          {slides.map((slide) => (
            <article
              key={slide.id}
              className="w-[82vw] max-w-[335px] sm:w-[340px] lg:w-[355px] aspect-square shrink-0 snap-center rounded-2xl bg-[#000B18] border border-[#1E3A8A]/80 overflow-hidden flex flex-col shadow-[0_16px_40px_-16px_rgba(37,99,235,0.45)]"
            >
              <div className="px-4 pt-3.5 flex items-center justify-between">
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#38BDF8]">
                  {slide.label}
                </span>
                <span className="font-['JetBrains_Mono',monospace] text-xs text-slate-400 tabular-nums">
                  {slide.id}/7
                </span>
              </div>

              {slide.renderVisual()}

              <div className="bg-[#061529] border-t border-[#1E3A8A]/80 px-4 py-3.5 shrink-0">
                <p className="text-base font-bold text-white leading-snug">
                  {slide.bottomText}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Indicador de imágenes">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ver imagen ${idx + 1}: ${slide.label}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'w-7 bg-[#38BDF8]'
                  : 'w-2.5 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
