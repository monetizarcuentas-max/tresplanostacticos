import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenCheckout: () => void;
}

const floatingMockups = [
  {
    id: 'plano-1',
    src: '/assets/aistudio/mockup_plano_1_372c48c8.webp',
    alt: 'Plano 01 PDF — Arquitectura Exacta ABO y CBO',
    wrapperClass:
      'left-[1%] sm:left-[0%] top-[4%] w-[39%] sm:w-[38%] z-10 -rotate-6 mockup-float-1',
  },
  {
    id: 'plano-2',
    src: '/assets/aistudio/mockup_plano_2_70d8de03.webp',
    alt: 'Plano 02 PDF — Ángulos, Niveles y Creativos que Venden',
    wrapperClass:
      'left-[30%] top-[-2%] w-[41%] sm:w-[40%] z-20 rotate-1 mockup-float-2',
  },
  {
    id: 'plano-3',
    src: '/assets/aistudio/mockup_plano_3_dab7ee0a.webp',
    alt: 'Plano 03 PDF — Tableros de KPIs y Semáforos de Decisión',
    wrapperClass:
      'right-[1%] sm:right-[0%] top-[5%] w-[39%] sm:w-[38%] z-10 rotate-6 mockup-float-3',
  },
  {
    id: 'bonus-1',
    src: '/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp',
    alt: 'Bonus 1 — Guiones de Cierre por WhatsApp e Instagram',
    wrapperClass:
      'left-[4%] sm:left-[5%] bottom-[1%] w-[40%] sm:w-[39%] z-30 -rotate-3 mockup-float-4',
  },
  {
    id: 'bonus-2',
    src: '/assets/aistudio/mockup_calculadora_blanca_afd39669.webp',
    alt: 'Bonus 2 — Mini App «Tu Límite por Venta»',
    wrapperClass:
      'right-[1%] sm:right-[0%] bottom-[-3%] w-[51%] sm:w-[51%] z-40 rotate-2 mockup-float-5',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCheckout }) => {
  return (
    <section
      id="sistema"
      className="relative overflow-hidden bg-[#000B18] text-white py-10 sm:py-16 lg:py-20 border-b border-slate-800/80"
    >
      {/* Subtle dark tech grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 28%, rgba(37, 99, 235, 0.24) 0%, transparent 48%), radial-gradient(circle at 82% 68%, rgba(139, 92, 246, 0.24) 0%, transparent 50%)',
        }}
      />

      {/* Electric blue & neon violet diffused ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#2563EB]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 w-[420px] h-[420px] rounded-full bg-[#8B5CF6]/20 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start text-left min-w-0">
            <p className="text-sm font-semibold text-[#38BDF8] tracking-wide">
              Para vender por web o por WhatsApp · Productos y servicios
            </p>

            <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[44px] font-extrabold tracking-tight leading-[1.12] text-white text-balance max-w-full">
              <span className="block">
                Tu campaña más rentable de Meta Ads
              </span>
              <span className="mt-3 inline-flex max-w-full items-center align-middle">
                <span className="relative inline-flex max-w-full items-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-2xl overflow-hidden blur-md opacity-75"
                  >
                    <span className="neon-orbit-gradient absolute left-1/2 top-1/2 w-[240%] aspect-square" />
                  </span>
                  <span className="relative inline-flex max-w-full rounded-xl p-[2px] overflow-hidden bg-slate-800/80">
                    <span
                      aria-hidden="true"
                      className="neon-orbit-gradient absolute left-1/2 top-1/2 w-[240%] aspect-square"
                    />
                    <span className="relative z-10 inline-flex items-center rounded-[10px] bg-[#041226] px-4 py-1.5 sm:px-5 sm:py-2">
                      <span className="text-2xl sm:text-4xl lg:text-[38px] font-extrabold tracking-tight bg-gradient-to-r from-[#38BDF8] via-white to-[#A855F7] bg-clip-text text-transparent">
                        LISTA EN 45 MINUTOS
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </h1>

            <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-xl">
              Copia y pega los <strong className="text-white">3 Planos Tácticos PDF</strong> para armar tus campañas sin cursos largos ni horas de video. Pensado para ti si ya conoces lo básico del Administrador de Anuncios.
            </p>

            {/* Tarjeta de oferta */}
            <div className="mt-6 w-full max-w-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-xl px-3.5 py-4 sm:p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm sm:text-base font-semibold text-slate-300 tabular-nums">
                  Valor total $125 USD
                </span>
                <span className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight tabular-nums">
                  Hoy $27 USD
                </span>
                <span className="text-sm font-medium text-slate-300">
                  Pago único · Acceso inmediato
                </span>
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-700/80 space-y-2 text-[13px] sm:text-sm">
                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="font-semibold text-slate-100 truncate">
                    Bonus 1: Guiones WhatsApp e IG
                  </span>
                  <span className="shrink-0 flex items-center gap-1.5 tabular-nums">
                    <span className="text-slate-400 line-through">$19</span>
                    <span className="font-extrabold text-[#38BDF8]">GRATIS</span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="font-semibold text-slate-100 truncate">
                    Bonus 2: Mini App «Tu Límite por Venta»
                  </span>
                  <span className="shrink-0 flex items-center gap-1.5 tabular-nums">
                    <span className="text-slate-400 line-through">$29</span>
                    <span className="font-extrabold text-[#38BDF8]">GRATIS</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Botón CTA Principal */}
            <div className="mt-6 w-full max-w-xl">
              <button
                type="button"
                data-primary-cta="true"
                onClick={onOpenCheckout}
                className="w-full sm:w-auto min-h-[48px] px-7 py-4 text-base sm:text-lg font-extrabold text-white bg-gradient-to-r from-[#2563EB] to-[#1E40AF] hover:from-[#3B82F6] hover:to-[#2563EB] active:scale-[0.99] transition-all rounded-lg shadow-[0_10px_30px_-8px_rgba(37,99,235,0.7)] flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <span>Quiero los 3 planos por $27 USD</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <p className="mt-3.5 text-sm font-medium text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[#38BDF8] font-semibold">Devolución de 14 días</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>Descarga en PDF</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>Sin videos eternos</span>
              </p>
            </div>
          </div>

          {/* Right Column: Floating 3D Product Mockups Stage (WebP) */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-2 min-w-0">
            <div className="relative w-full max-w-[520px] h-[340px] sm:h-[450px] lg:h-[500px] mx-auto">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#38BDF8]/15 to-[#A855F7]/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full border border-[#38BDF8]/15"
              />

              {floatingMockups.map((mockup) => (
                <div
                  key={mockup.id}
                  className={`absolute ${mockup.wrapperClass} transition-transform duration-300 hover:scale-[1.04] hover:z-50`}
                >
                  <img
                    src={mockup.src}
                    alt={mockup.alt}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_32px_rgba(0,0,0,0.85)]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
