import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const handleScrollToOffer = () => {
    const offerEl = document.getElementById('oferta');
    if (offerEl) {
      offerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-[#F8FAFC] tactical-grid-light py-12 sm:py-16 lg:py-20 border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Resultado concreto, tiempo y ahorro */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-4">
              Para vender por tu web o por WhatsApp
            </div>

            <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-extrabold text-[#0F172A] tracking-tight leading-[1.09] text-balance max-w-2xl mb-5">
              Arma en 45 minutos una campaña de Meta que te traiga ventas, sin quemar dinero probando
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl mb-8">
              Copias el plano en tu cuenta y sabes{' '}
              <strong className="font-bold text-[#0F172A]">cuándo subir, esperar o apagar.</strong>
            </p>

            <div>
              <button
                type="button"
                onClick={handleScrollToOffer}
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Ver la oferta completa</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Columna Derecha: Marco limpio con brillo mostrando la imagen de los planos */}
          <div className="lg:col-span-6">
            <div className="relative group">
              {/* Brillo suave exterior */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-3xl luminous-border-bg opacity-45 blur-lg transition-opacity duration-300 group-hover:opacity-65"
                aria-hidden="true"
              />

              {/* Marco luminoso limpio */}
              <div className="relative rounded-3xl p-[1.5px] luminous-border-bg shadow-[0_24px_48px_-16px_rgba(15,23,42,0.35)]">
                <div className="rounded-[22.5px] bg-[#0B1324] px-4 py-8 sm:px-8 sm:py-10 overflow-hidden relative">
                  {/* Resplandor interior sutil */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_68%)]"
                    aria-hidden="true"
                  />

                  {!imgFailed ? (
                    <div className="relative z-10 flex items-center justify-center">
                      <img
                        src="/assets/aistudio/mockup_plano_2_70d8de03.webp"
                        alt="Plano 02: Ángulos, Niveles y Creativos"
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() => setImgFailed(true)}
                        className="w-28 sm:w-36 lg:w-40 h-auto object-contain -rotate-6 -mr-6 sm:-mr-8 translate-y-2 opacity-90 drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
                      />
                      <img
                        src="/assets/aistudio/mockup_plano_1_372c48c8.webp"
                        alt="Plano 01: Arquitectura Exacta ABO y CBO de Sinergia Digital"
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() => setImgFailed(true)}
                        className="relative z-20 w-36 sm:w-44 lg:w-48 h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.75)]"
                      />
                      <img
                        src="/assets/aistudio/mockup_plano_3_dab7ee0a.webp"
                        alt="Plano 03: Tableros de KPIs y Semáforos de Decisión"
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() => setImgFailed(true)}
                        className="w-28 sm:w-36 lg:w-40 h-auto object-contain rotate-6 -ml-6 sm:-ml-8 translate-y-2 opacity-90 drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                  ) : (
                    <div className="relative z-10 h-60 flex flex-col items-center justify-center text-center text-white px-4">
                      <div className="font-mono text-sm font-bold text-[#38BDF8] mb-2">
                        Sinergia Digital
                      </div>
                      <div className="text-xl font-extrabold">
                        Los 3 Planos Tácticos de Meta Ads
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-sm sm:text-base text-[#475569]">
              23 compras en 30 días, con un ROAS de 8,44, en una tienda online de mates y termos (19 nov al 18 dic 2026). Resultado de un negocio, no garantiza el tuyo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
