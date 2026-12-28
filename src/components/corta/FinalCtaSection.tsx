import React from 'react';
import { ShieldCheck, Zap, Lock } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenCheckout: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenCheckout }) => {
  return (
    <section className="py-20 md:py-28 bg-[#F8FAFC] border-b border-slate-200 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] bg-gradient-to-r from-blue-100/50 via-cyan-100/30 to-blue-100/50 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-sm font-bold text-[#1E40AF] block mb-3">
          Descarga inmediata · Productos y servicios
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight max-w-2xl mx-auto leading-tight text-balance">
          Deja de improvisar en Meta Ads.
        </h2>

        <p className="mt-5 text-base text-[#334155] max-w-2xl mx-auto leading-relaxed text-balance">
          Descarga hoy los <strong className="text-[#0F172A]">3 Planos Tácticos PDF · Hoy $27 USD</strong> (<span className="text-slate-600 font-medium">Valor total $125 USD</span>) y arma tus campañas en 45 minutos.
        </p>

        <p className="mt-3 text-base font-bold text-[#1E40AF]">
          Incluye gratis: Guiones de Cierre WhatsApp e IG + Mini App «Tu Límite por Venta»
        </p>

        <div className="mt-8 flex flex-col items-center">
          <button
            type="button"
            data-primary-cta="true"
            onClick={onOpenCheckout}
            className="w-full sm:w-auto px-7 sm:px-10 py-4 text-base sm:text-lg font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] active:scale-[0.98] transition-all rounded-lg shadow-lg hover:shadow-xl flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <span>Quiero los 3 planos por $27 USD</span>
            <span className="text-sm font-medium text-blue-100 leading-snug">
              + Bonus 1: Guiones WhatsApp e IG (Gratis)
              <br />
              + Bonus 2: Mini App «Tu Límite por Venta» (Gratis)
            </span>
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-slate-600">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#06B6D4]" />
              Acceso inmediato
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#1E40AF]" />
              Pago único
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1E40AF]" />
              Devolución de 14 días
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
