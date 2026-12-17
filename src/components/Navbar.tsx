import React from 'react';

interface NavbarProps {
  onNavigateHome?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome }) => {
  return (
    <header className="relative w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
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
      </div>
    </header>
  );
};
