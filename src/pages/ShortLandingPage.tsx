import React from 'react';
import { HeroSection } from '../components/corta/HeroSection';
import { FunnelCarouselSection } from '../components/corta/FunnelCarouselSection';
import { OfferBreakdown } from '../components/corta/OfferBreakdown';
import { ComparisonSection } from '../components/corta/ComparisonSection';
import { ResultsAndReviewsSection } from '../components/corta/ResultsAndReviewsSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { GuaranteeSection } from '../components/GuaranteeSection';
import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/corta/FinalCtaSection';
import type { LegalDocType } from '../components/LegalDocumentView';

interface ShortLandingPageProps {
  onOpenCheckout: () => void;
  onOpenLegalDoc: (doc: LegalDocType) => void;
}

export const ShortLandingPage: React.FC<ShortLandingPageProps> = ({
  onOpenCheckout,
  onOpenLegalDoc,
}) => {
  return (
    <>
      {/* Bloque 1: Hero directo */}
      <HeroSection onOpenCheckout={onOpenCheckout} />

      {/* Bloque 2: Carrusel deslizable de 7 láminas */}
      <FunnelCarouselSection />

      {/* Bloque 3: Qué incluye + Precio destacado */}
      <OfferBreakdown onOpenCheckout={onOpenCheckout} />

      {/* Bloque 4: Caso Mates y capturas verificadas de cuentas reales */}
      <ResultsAndReviewsSection />

      {/* Bloque 5: Reseñas completas (texto intacto) */}
      <ReviewsSection />

      {/* Bloque 6: Comparativa Antes / Después */}
      <ComparisonSection />

      {/* Bloque 7: Garantía de implementación */}
      <GuaranteeSection onOpenGuaranteePolicy={() => onOpenLegalDoc('garantias')} />

      {/* Bloque 8: Preguntas frecuentes */}
      <FaqSection onOpenCheckout={onOpenCheckout} />

      {/* Bloque 9: Cierre final */}
      <FinalCtaSection onOpenCheckout={onOpenCheckout} />
    </>
  );
};
