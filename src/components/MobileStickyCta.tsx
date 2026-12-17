import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface MobileStickyCtaProps {
  mode: 'long' | 'short';
  onOpenCheckout: () => void;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({
  mode,
  onOpenCheckout,
}) => {
  const [pastHero, setPastHero] = useState(false);
  const [inOrPastOffer, setInOrPastOffer] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      const heroEl = document.getElementById(mode === 'short' ? 'sistema' : 'hero');
      const offerEl = document.getElementById('oferta');

      if (heroEl) {
        const heroBottom = heroEl.getBoundingClientRect().bottom;
        setPastHero(heroBottom < 80);
      } else {
        setPastHero(window.scrollY > 360);
      }

      if (mode === 'short') {
        setInOrPastOffer(true);
      } else if (offerEl) {
        const rect = offerEl.getBoundingClientRect();
        setInOrPastOffer(rect.top <= window.innerHeight * 0.65);
      }
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [mode]);

  if (!pastHero) return null;

  const handleAction = () => {
    if (mode === 'short' || inOrPastOffer) {
      onOpenCheckout();
      return;
    }
    const offerEl = document.getElementById('oferta');
    if (offerEl) {
      offerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 w-full box-border overflow-hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.08)]">
      <button
        type="button"
        onClick={handleAction}
        className="w-full max-w-full min-w-0 py-3 px-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <span className="truncate">
          {mode === 'short' || inOrPastOffer ? 'Quiero los 3 planos · $27 USD' : 'Ver la oferta'}
        </span>
        {mode === 'short' || inOrPastOffer ? (
          <ArrowRight className="w-4 h-4 shrink-0" />
        ) : (
          <ArrowDown className="w-4 h-4 shrink-0" />
        )}
      </button>
    </div>
  );
};
