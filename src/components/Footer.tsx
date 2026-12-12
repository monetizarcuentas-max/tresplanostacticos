import React from 'react';
import type { LegalDocType } from './LegalDocumentView';

interface FooterProps {
  onOpenCheckout: () => void;
  onOpenLegalDoc: (doc: LegalDocType) => void;
  onNavigateHome?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCheckout, onOpenLegalDoc, onNavigateHome }) => {
  return (
    <footer className="py-12 bg-[#F8FAFC] border-t border-slate-200 text-[#334155] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2.5 text-base font-extrabold text-[#0F172A] tracking-tight mb-1.5">
              <img
                src="/assets/aistudio/favicon_a338cf28.png"
                alt="Isotipo Sinergia Digital"
                referrerPolicy="no-referrer"
                className="w-6 h-6 object-contain shrink-0"
              />
              <span>Sinergia Digital</span>
            </div>
            <p className="text-slate-500 text-xs max-w-md">
              El Atajo de Meta Ads · Sistema práctico en 3 Planos Tácticos PDF para Web y Mensajes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#334155] font-medium">
            <a href="#criterio" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Criterio</a>
            <a href="#resolver" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Qué resuelve</a>
            <a href="#planos" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Los 3 Planos</a>
            <a href="#resultados" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Resultados</a>
            <a href="#oferta" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Oferta</a>
            <a href="#faq" onClick={() => onNavigateHome?.()} className="hover:text-[#1E40AF] transition-colors whitespace-nowrap">Preguntas</a>
            <button type="button" onClick={onOpenCheckout} className="text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer font-bold whitespace-nowrap">
              Quiero el atajo · $27 USD
            </button>
          </div>
        </div>

        {/* Enlaces Obligatorios & Legales */}
        <div className="pt-6 space-y-4 text-[11px] text-slate-500 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-[#334155]">
            <a
              href="#privacidad"
              onClick={(e) => {
                e.preventDefault();
                onOpenLegalDoc('privacidad');
              }}
              className="hover:text-[#1E40AF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Política de Privacidad
            </a>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <a
              href="#terminos"
              onClick={(e) => {
                e.preventDefault();
                onOpenLegalDoc('terminos');
              }}
              className="hover:text-[#1E40AF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Términos y Condiciones
            </a>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <a
              href="#garantias"
              onClick={(e) => {
                e.preventDefault();
                onOpenLegalDoc('garantias');
              }}
              className="hover:text-[#1E40AF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Política de Garantías y Acompañamiento
            </a>
          </div>

          <div className="space-y-1.5 max-w-3xl mx-auto text-slate-400 leading-relaxed">
            <div className="font-medium text-slate-500">
              © 2026 Sinergia Digital · Todos los derechos reservados.
            </div>
            <p>
              Este sitio no es parte del sitio web de Facebook o Meta Platforms, Inc. Además, este sitio no está respaldado por Facebook de ninguna manera. FACEBOOK es una marca registrada de META PLATFORMS, Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
