import React from 'react';
import { Hero } from '../components/Hero';
import { ManifestoSection } from '../components/ManifestoSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ResultsSection } from '../components/ResultsSection';
import { CreatorSection } from '../components/CreatorSection';
import { OfferSection } from '../components/OfferSection';
import { ReviewsSection } from '../components/ReviewsSection';
import { BlueprintsSection } from '../components/BlueprintsSection';
import { GuaranteeSection } from '../components/GuaranteeSection';
import { FaqSection } from '../components/FaqSection';
import type { LegalDocType } from '../components/LegalDocumentView';

interface LongLandingPageProps {
  onOpenCheckout: () => void;
  onOpenLegalDoc: (doc: LegalDocType) => void;
}

export const LongLandingPage: React.FC<LongLandingPageProps> = ({
  onOpenCheckout,
  onOpenLegalDoc,
}) => {
  return (
    <>
      {/* 1. Primera pantalla */}
      <Hero />

      {/* 2. El problema */}
      <ManifestoSection />

      {/* 3. Cómo funciona */}
      <HowItWorksSection />

      {/* 4. Resultados */}
      <ResultsSection />

      {/* 5. Quién lo hizo */}
      <CreatorSection />

      {/* 6. La oferta */}
      <OfferSection onOpenCheckout={onOpenCheckout} />

      {/* 7. Reseñas completas */}
      <ReviewsSection />

      {/* 8. Qué trae cada plano */}
      <BlueprintsSection />

      {/* 9. Garantía y preguntas frecuentes */}
      <GuaranteeSection onOpenGuaranteePolicy={() => onOpenLegalDoc('garantias')} />
      <FaqSection onOpenCheckout={onOpenCheckout} />
    </>
  );
};
