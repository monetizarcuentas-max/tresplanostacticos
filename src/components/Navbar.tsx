import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';

interface NavbarProps {
  onNavigateHome?: () => void;
  showCheckoutTrust?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateHome,
  showCheckoutTrust = false,
}) => {
  return (
    <header
      className={`w-full border-b border-slate-200 ${
        showCheckoutTrust
          ? 'sticky top-0 z-40 bg-white/95 backdrop-blur-xs'
          : 'relative bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome?.();
          }}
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

        {showCheckoutTrust && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#334155]">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 text-[#1E40AF] shrink-0" />
              <span>Devolución de 14 días</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Zap className="w-4 h-4 text-[#1E40AF] shrink-0" />
              <span>Acceso inmediato</span>
            </span>
          </div>
        )}
      </div>
    </header>
  );
};
