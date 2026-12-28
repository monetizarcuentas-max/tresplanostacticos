import React from 'react';
import type { LegalDocType } from './LegalDocumentView';

interface FooterProps {
  onOpenCheckout: () => void;
  onOpenLegalDoc: (doc: LegalDocType) => void;
  onNavigateSection?: (sectionId?: string) => void;
  isShortLanding?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCheckout,
  onOpenLegalDoc,
  onNavigateSection,
  isShortLanding = false,
}) => {
  const navLinks = isShortLanding
    ? [
        { id: 'carrusel', label: 'Por dentro' },
        { id: 'contenido', label: 'La oferta' },
        { id: 'resultados-corta', label: 'Resultados' },
        { id: 'resenas', label: 'Reseñas' },
        { id: 'faq', label: 'Preguntas' },
      ]
    : [
        { id: 'como-funciona', label: 'Cómo funciona' },
        { id: 'resultados', label: 'Resultados' },
        { id: 'oferta', label: 'La oferta' },
        { id: 'planos', label: 'Qué trae cada plano' },
        { id: 'faq', label: 'Preguntas' },
      ];

  return (
    <footer className="py-12 pb-28 md:pb-12 bg-[#F8FAFC] border-t border-slate-200 text-[#334155] text-sm">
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
            <p className="text-slate-500 text-sm max-w-md mb-1.5">
              El Atajo de Meta Ads · 3 Planos Tácticos PDF para Ventas Web y Mensajes.
            </p>
            <a
              href="mailto:hola@sinergiadigital.agency"
              className="text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              Contacto: hola@sinergiadigital.agency
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#334155] font-medium">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection?.(link.id);
                }}
                className="hover:text-[#1E40AF] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenCheckout}
              className="text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer font-bold whitespace-nowrap"
            >
              Quiero los 3 planos · $27 USD
            </button>
          </div>
        </div>

        {/* Enlaces Obligatorios & Legales */}
        <div className="pt-6 space-y-4 text-sm text-slate-500 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium text-[#334155]">
            <a
              href="/privacidad"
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
              href="/terminos"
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
              href="/garantias"
              onClick={(e) => {
                e.preventDefault();
                onOpenLegalDoc('garantias');
              }}
              className="hover:text-[#1E40AF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Política de Garantía de Devolución
            </a>
          </div>

          <div className="space-y-1.5 max-w-3xl mx-auto text-slate-500 leading-relaxed text-sm">
            <div className="font-medium text-slate-600">
              © 2026 Sinergia Digital · hola@sinergiadigital.agency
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
