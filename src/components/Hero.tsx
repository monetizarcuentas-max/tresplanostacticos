import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenCheckout: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCheckout }) => {
  const heroCards = [
    {
      label: 'CPA',
      sublabel: 'Costo por resultado',
      title: 'Leer cuánto te cuesta vender',
      body: 'Si no sabés leer el CPA, no sabés cuánto te está costando una venta o un chat.',
      offsetClass: 'lg:-translate-x-2',
      delayClass: 'hero-float-delay-1',
    },
    {
      label: 'CTR',
      sublabel: 'Retención del anuncio',
      title: 'Detectar si frena el scroll',
      body: 'Si el CTR es bajo, el anuncio no detiene el scroll o el gancho no conecta.',
      offsetClass: 'lg:translate-x-3',
      delayClass: 'hero-float-delay-2',
    },
    {
      label: 'Escalar',
      sublabel: 'Crecimiento controlado',
      title: 'Escalar sin romper lo que funciona',
      body: 'Subir presupuesto, crecer por oferta, creatividad, mercado y audiencia, y darte cuenta cuando crecer deteriora.',
      offsetClass: 'lg:-translate-x-1',
      delayClass: 'hero-float-delay-3',
    },
  ];

  return (
    <section className="relative bg-[#F8FAFC] tactical-grid-light py-16 sm:py-20 lg:py-24 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Propuesta de valor directa */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-mono font-semibold text-[#1E40AF] tracking-wide mb-4">
              El Atajo de Meta Ads · Sinergia Digital
            </div>

            <h1 className="text-[clamp(2.25rem,4vw,3.6rem)] font-extrabold text-[#0F172A] tracking-tight leading-[1.08] text-balance max-w-2xl mb-5">
              Meta Ads con criterio, sin perder tiempo en cursos eternos.
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl mb-6">
              Decidí qué mirar, qué tocar y cuándo escalar con{' '}
              <strong className="font-bold text-[#0F172A]">3 Planos Tácticos PDF</strong>{' '}
              listos para aplicar en Web y Mensajes.
            </p>

            {/* Destacados cortos sin cápsulas ni ruido */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono font-medium text-[#0F172A] mb-8">
              <span>3 Planos Tácticos PDF</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>2 Bonus (Guiones + Mini App Semáforo)</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-[#1E40AF] font-bold">Pago único de $27 USD</span>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Quiero el atajo ahora · $27 USD</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Columna Derecha: 3 Tarjetas flotantes en perspectiva 3D con bordes luminosos */}
          <div className="lg:col-span-5 [perspective:1100px]">
            <div className="flex flex-col gap-4 sm:gap-5">
              {heroCards.map((card) => (
                <div
                  key={card.label}
                  className={`hero-float-card ${card.delayClass} ${card.offsetClass} relative group`}
                >
                  {/* Halo luminoso suave detrás de la tarjeta */}
                  <div
                    className="pointer-events-none absolute -inset-0.5 rounded-2xl luminous-border-bg opacity-45 blur-md group-hover:opacity-75 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  {/* Marco de borde luminoso */}
                  <div className="relative rounded-2xl p-[1.5px] luminous-border-bg shadow-[0_18px_38px_-14px_rgba(30,64,175,0.4)]">
                    <div className="rounded-[14.5px] bg-[#0F172A] text-white p-5 sm:p-5.5">
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <span className="font-mono text-sm font-bold text-[#38BDF8]">
                          {card.label}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {card.sublabel}
                        </span>
                      </div>

                      <h2 className="text-sm sm:text-base font-bold text-white mb-1 leading-snug">
                        {card.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
