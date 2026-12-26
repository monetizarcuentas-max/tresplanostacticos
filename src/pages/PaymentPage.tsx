import React, { useEffect } from 'react';
import { ArrowRight, Lock } from 'lucide-react';

export const WHOP_CHECKOUT_URL =
  'https://whop.com/sinergia-digital-fad3/el-atajo-de-meta-ads';

export const PaymentPage: React.FC = () => {
  useEffect(() => {
    window.location.replace(WHOP_CHECKOUT_URL);
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] min-h-[70vh] flex items-center">
      <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-xs space-y-5">
          <div className="w-12 h-12 rounded-xl bg-[#F1F5F9] border border-slate-200 flex items-center justify-center text-[#1E40AF] mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <h1 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
            Redirigiendo al pago seguro con Whop
          </h1>

          <p className="text-base text-[#334155] leading-relaxed">
            En un instante se abrirá la página oficial de pago. Si no avanza automáticamente, pulsa el botón de abajo.
          </p>

          <a
            href={WHOP_CHECKOUT_URL}
            className="w-full py-4 px-6 rounded-xl text-base font-extrabold text-[#0F172A] bg-gradient-to-r from-[#FBBF24] to-[#F97316] hover:from-[#FCD34D] hover:to-[#FB923C] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)] transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Continuar al pago seguro con Whop</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
};
