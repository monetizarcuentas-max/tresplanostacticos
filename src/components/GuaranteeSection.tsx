import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface GuaranteeSectionProps {
  onOpenGuaranteePolicy?: () => void;
}

export const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ onOpenGuaranteePolicy }) => {
  const stepsToClaim = [
    {
      num: '01',
      text: 'Armas tu campaña como indican los planos y la dejas activa al menos 4 días.',
    },
    {
      num: '02',
      text: 'Dentro de los 14 días desde tu compra, escribe a hola@sinergiadigital.agency desde el correo con el que compraste y adjunta las capturas de tu Administrador de anuncios.',
    },
    {
      num: '03',
      text: 'Te devuelvo el 100 % por Whop al mismo medio de pago. Puede tardar de 3 a 7 días hábiles, porque depende de tu banco.',
    },
  ];

  return (
    <section id="garantia" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#1E40AF]/25 p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 w-64 h-64 bg-[#06B6D4]/10 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-[#F1F5F9] border-2 border-[#1E40AF] flex items-center justify-center text-[#1E40AF] shrink-0">
              <ShieldCheck className="w-9 h-9 text-[#1E40AF]" />
            </div>

            <div className="flex-1">
              <div className="text-sm font-mono font-bold text-[#1E40AF] mb-2 text-center sm:text-left">
                Devolución del 100 % de tu dinero
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug mb-4 text-center sm:text-left">
                Garantía de devolución de 14 días
              </h2>

              <p className="text-base text-[#334155] leading-relaxed mb-5">
                Aplica los planos, y si en 14 días desde tu compra sientes que no son para ti, te devuelvo el 100 % de tu dinero.
              </p>

              {/* Pasos claros para pedir la revisión */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 mb-5 space-y-3">
                <div className="text-sm font-bold text-[#0F172A]">
                  Cómo pedir la devolución en 3 pasos:
                </div>
                {stepsToClaim.map((step) => (
                  <div key={step.num} className="flex items-start gap-3 text-base text-[#334155]">
                    <span className="font-mono text-sm font-bold text-[#1E40AF] pt-0.5 shrink-0">
                      {step.num}
                    </span>
                    <span className="leading-relaxed">{step.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-[#0F172A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <span>Devolución del 100 %</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <span>Al mismo medio de pago</span>
                </span>
              </div>

              {onOpenGuaranteePolicy && (
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-sm text-slate-500">
                    Se piden capturas de la campaña aplicada.
                  </span>
                  <a
                    href="#garantias"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenGuaranteePolicy();
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4 cursor-pointer shrink-0"
                  >
                    <span>Ver condiciones completas</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
