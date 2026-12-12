import React from 'react';

interface NavbarProps {
  onOpenCheckout: () => void;
  onNavigateHome?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCheckout, onNavigateHome }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark + Isotipo */}
        <a
          href="#"
          onClick={() => onNavigateHome?.()}
          className="inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/favicon_a338cf28.png"
            alt="Isotipo Sinergia Digital"
            referrerPolicy="no-referrer"
            className="w-7 h-7 object-contain shrink-0"
          />
          <span>Sinergia Digital</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#334155]">
          <a
            href="#criterio"
            onClick={() => onNavigateHome?.()}
            className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Criterio
          </a>
          <a
            href="#resolver"
            onClick={() => onNavigateHome?.()}
            className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Qué resuelve
          </a>
          <a
            href="#planos"
            onClick={() => onNavigateHome?.()}
            className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Los 3 Planos
          </a>
          <a
            href="#oferta"
            onClick={() => onNavigateHome?.()}
            className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Oferta
          </a>
          <a
            href="#faq"
            onClick={() => onNavigateHome?.()}
            className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Preguntas
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCheckout}
            className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quiero el atajo · $27
          </button>
        </div>
      </div>
    </header>
  );
};
