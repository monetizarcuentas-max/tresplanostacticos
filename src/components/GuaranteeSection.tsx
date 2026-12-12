import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface GuaranteeSectionProps {
  onOpenGuaranteePolicy?: () => void;
}

export const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ onOpenGuaranteePolicy }) => {
  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#1E40AF]/25 p-8 sm:p-12 shadow-sm relative overflow-hidden">
          {/* Subtle cyan glow accent */}
          <div 
            className="pointer-events-none absolute -right-20 -bottom-20 w-64 h-64 bg-[#06B6D4]/10 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left relative z-10">
            {/* Shield Icon Box */}
            <div className="w-16 h-16 rounded-2xl bg-[#F1F5F9] border-2 border-[#1E40AF] flex items-center justify-center text-[#1E40AF] shrink-0 shadow-xs">
              <ShieldCheck className="w-9 h-9 text-[#1E40AF]" />
            </div>

            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF] mb-2">
                GARANTÍA DE IMPLEMENTACIÓN REAL · AUDITORÍA 1 A 1
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug mb-4">
                Garantía de Implementación Real y Auditoría 1 a 1 sin cargo
              </h2>

              <p className="text-base text-[#334155] leading-relaxed mb-4 font-normal">
                No hacemos promesas de reembolso de dinero porque los 3 Planos Tácticos PDF y el Bonus operativo te los quedás descargados de por vida.
              </p>

              <p className="text-base text-[#334155] leading-relaxed mb-6 font-normal">
                En su lugar, tenés una Garantía de Implementación Real: si montás tus campañas siguiendo los 3 Planos Tácticos PDF (mostrando que las dejaste rodar al menos 4 días con el presupuesto recomendado) y necesitás destrabar tus métricas, tenés una revisión 1 a 1 de 20 minutos conmigo por videollamada para revisar tus activos, ángulos y semáforo de KPIs y dejar tus campañas rodando correctamente.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#0F172A] justify-center sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                  <span>Revisión 1 a 1 en vivo por videollamada</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                  <span>Auditoría de tu estructura ABO / CBO y ángulos</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                  <span>Destrabamos tus métricas juntos</span>
                </span>
              </div>

              {onOpenGuaranteePolicy && (
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <a
                    href="#garantias"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenGuaranteePolicy();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4 cursor-pointer"
                  >
                    <span>Ver condiciones completas en la Política de Garantías y Acompañamiento</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
