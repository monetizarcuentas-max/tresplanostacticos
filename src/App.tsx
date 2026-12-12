import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ManifestoSection } from './components/ManifestoSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { BlueprintsSection } from './components/BlueprintsSection';
import { ResultsSection } from './components/ResultsSection';
import { OfferSection } from './components/OfferSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CheckoutModal } from './components/CheckoutModal';
import { UpsellModal } from './components/UpsellModal';
import { LegalDocumentView, type LegalDocType } from './components/LegalDocumentView';

const getLegalDocFromLocation = (): LegalDocType | null => {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const candidate = hash || path;
  if (candidate === 'privacidad' || candidate === 'terminos' || candidate === 'garantias') {
    return candidate;
  }
  return null;
};

export default function App() {
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [hasUpsell, setHasUpsell] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(() => getLegalDocFromLocation());

  useEffect(() => {
    const handleHashChange = () => {
      const nextDoc = getLegalDocFromLocation();
      setActiveLegalDoc(nextDoc);
      if (nextDoc) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const handleOpenLegalDoc = (doc: LegalDocType) => {
    window.location.hash = doc;
    setActiveLegalDoc(doc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setActiveLegalDoc(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHomeSection = () => {
    if (activeLegalDoc) {
      setActiveLegalDoc(null);
    }
  };

  // Triggered when user clicks any CTA button on the page -> opens Upsell (+$6 USD) first
  const handleInitiatePurchase = () => {
    setIsUpsellOpen(true);
  };

  const handleAcceptUpsell = () => {
    setHasUpsell(true);
    setIsUpsellOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleSkipUpsell = () => {
    setHasUpsell(false);
    setIsUpsellOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#334155] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Bar Navigation */}
      <Navbar
        onOpenCheckout={handleInitiatePurchase}
        onNavigateHome={handleNavigateHomeSection}
      />

      {/* Main Content or Dedicated Legal Document View */}
      <main className="flex-1">
        {activeLegalDoc ? (
          <LegalDocumentView
            docType={activeLegalDoc}
            onBack={handleBackToHome}
            onSelectDoc={handleOpenLegalDoc}
          />
        ) : (
          <>
            {/* 1. Hero */}
            <Hero onOpenCheckout={handleInitiatePurchase} />

            {/* 2. Manifiesto / Por qué importa el criterio antes del botón */}
            <ManifestoSection onOpenCheckout={handleInitiatePurchase} />

            {/* 3. Grilla contrastante 01 a 08 ("Qué vas a poder resolver") */}
            <CapabilitiesSection />

            {/* 4. Desglose de los 3 Planos Tácticos PDF + Bonus */}
            <BlueprintsSection />

            {/* Evidencia en cuentas reales */}
            <ResultsSection />

            {/* 5. Bloque de compra / Oferta ($27 USD) */}
            <OfferSection onOpenCheckout={handleInitiatePurchase} />

            {/* Garantía de Implementación Real */}
            <GuaranteeSection onOpenGuaranteePolicy={() => handleOpenLegalDoc('garantias')} />

            {/* 6. Preguntas Frecuentes (FAQ) */}
            <FaqSection onOpenCheckout={handleInitiatePurchase} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenCheckout={handleInitiatePurchase}
        onOpenLegalDoc={handleOpenLegalDoc}
        onNavigateHome={handleNavigateHomeSection}
      />

      {/* Step 1: Upsell Modal Popup (+$6 USD) */}
      <UpsellModal
        isOpen={isUpsellOpen}
        onClose={() => setIsUpsellOpen(false)}
        onAcceptUpsell={handleAcceptUpsell}
        onSkipUpsell={handleSkipUpsell}
      />

      {/* Step 2: Checkout Modal ($27 USD or $33 USD) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        initialUpsell={hasUpsell}
      />
    </div>
  );
}
