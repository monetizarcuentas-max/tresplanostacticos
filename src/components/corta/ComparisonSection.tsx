import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export const ComparisonSection: React.FC = () => {
  return (
    <section id="comparativa" className="py-16 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left md:text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-bold text-[#1E40AF] block mb-2">
            Comparativa rápida
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight text-balance">
            Deja de probar a ciegas en tu cuenta
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <div className="bg-[#F1F5F9] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-sm font-bold text-slate-600 block mb-2">
                Sin método claro
              </span>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-6">
                Antes
              </h3>

              <div className="space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-medium leading-snug">
                    Semanas mirando videos largos sin saber qué tocar.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-medium leading-snug">
                    Públicos sueltos compitiendo entre sí y quemando dinero.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-medium leading-snug">
                    Apagar campañas por ansiedad a las 24 horas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-[#1E40AF] rounded-xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-sm font-bold text-[#1E40AF] block mb-2">
                Con El Atajo de Meta Ads
              </span>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-6">
                Después
              </h3>

              <div className="space-y-4 border-t border-slate-100 pt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-semibold leading-snug">
                    Armas todo en 45 minutos copiando 3 Planos PDF.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-semibold leading-snug">
                    Estructuras 4 ángulos claros para web o WhatsApp.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                  <p className="text-base text-[#0F172A] font-semibold leading-snug">
                    Decides con semáforo de KPIs y la Calculadora Margen Real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
