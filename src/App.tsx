import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';
import { LegalDocumentView, type LegalDocType } from './components/LegalDocumentView';
import { LongLandingPage } from './pages/LongLandingPage';
import { ShortLandingPage } from './pages/ShortLandingPage';
import { PaymentPage, type CheckoutOrderData } from './pages/PaymentPage';
import { ThankYouPage } from './pages/ThankYouPage';

type PageRoute =
  | 'home'
  | 'larga'
  | 'corta'
  | 'pago'
  | 'gracias'
  | LegalDocType;

type LandingPath = '/' | '/larga' | '/corta';

const getRouteFromLocation = (): PageRoute => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (path === 'larga') return 'larga';
  if (path === 'corta') return 'corta';
  if (path === 'pago' || path === 'checkout') return 'pago';
  if (path === 'gracias') return 'gracias';
  if (path === 'privacidad' || path === 'terminos' || path === 'garantias') {
    return path;
  }

  if (hash === 'privacidad' || hash === 'terminos' || hash === 'garantias') {
    return hash;
  }
  if (hash === 'politica-garantias') {
    return 'garantias';
  }

  return 'home';
};

const getLandingPathFromRoute = (route: PageRoute): LandingPath | null => {
  if (route === 'home') return '/';
  if (route === 'larga') return '/larga';
  if (route === 'corta') return '/corta';
  return null;
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => getRouteFromLocation());
  const [lastLandingPath, setLastLandingPath] = useState<LandingPath>(() => {
    const initial = getRouteFromLocation();
    return getLandingPathFromRoute(initial) ?? '/';
  });
  const [completedOrder, setCompletedOrder] = useState<CheckoutOrderData | null>(null);

  useEffect(() => {
    const stripStaleCheckoutHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'checkout' || hash === 'pago' || hash === 'gracias') {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }
    };

    stripStaleCheckoutHash();

    const handleRouteChange = () => {
      stripStaleCheckoutHash();
      const nextRoute = getRouteFromLocation();
      const maybeLanding = getLandingPathFromRoute(nextRoute);
      if (maybeLanding) {
        setLastLandingPath(maybeLanding);
      }
      setActiveRoute(nextRoute);
      if (nextRoute !== 'home' && nextRoute !== 'larga' && nextRoute !== 'corta') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const navigateToPath = (path: string, route: PageRoute) => {
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState(null, '', path);
    }
    const maybeLanding = getLandingPathFromRoute(route);
    if (maybeLanding) {
      setLastLandingPath(maybeLanding);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLegalDoc = (doc: LegalDocType) => {
    navigateToPath(`/${doc}`, doc);
  };

  const handleBackToLanding = () => {
    const routeForLanding: PageRoute =
      lastLandingPath === '/corta'
        ? 'corta'
        : lastLandingPath === '/larga'
          ? 'larga'
          : 'home';
    navigateToPath(lastLandingPath, routeForLanding);
  };

  const handleNavigateLandingSection = (sectionId?: string) => {
    const isOnLanding =
      activeRoute === 'home' || activeRoute === 'larga' || activeRoute === 'corta';

    if (!isOnLanding) {
      const routeForLanding: PageRoute =
        lastLandingPath === '/corta'
          ? 'corta'
          : lastLandingPath === '/larga'
            ? 'larga'
            : 'home';
      window.history.pushState(null, '', lastLandingPath);
      setActiveRoute(routeForLanding);
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInitiatePurchase = () => {
    navigateToPath('/pago', 'pago');
  };

  const handleCompleteOrder = (order: CheckoutOrderData) => {
    setCompletedOrder(order);
    navigateToPath('/gracias', 'gracias');
  };

  const isLegalRoute =
    activeRoute === 'privacidad' || activeRoute === 'terminos' || activeRoute === 'garantias';
  const isLongLanding = activeRoute === 'home' || activeRoute === 'larga';
  const isShortLanding = activeRoute === 'corta';

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#334155] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Encabezado superior no fijo */}
      <Navbar
        onNavigateHome={() => handleNavigateLandingSection()}
        showCheckoutTrust={activeRoute === 'pago'}
      />

      <main className="flex-1">
        {isLegalRoute ? (
          <LegalDocumentView
            docType={activeRoute}
            onBack={handleBackToLanding}
            onSelectDoc={handleOpenLegalDoc}
          />
        ) : activeRoute === 'pago' ? (
          <PaymentPage
            onBack={handleBackToLanding}
            onCompleteOrder={handleCompleteOrder}
          />
        ) : activeRoute === 'gracias' ? (
          <ThankYouPage
            order={completedOrder}
            onBackToHome={handleBackToLanding}
          />
        ) : isShortLanding ? (
          <ShortLandingPage
            onOpenCheckout={handleInitiatePurchase}
            onOpenLegalDoc={handleOpenLegalDoc}
          />
        ) : (
          <LongLandingPage
            onOpenCheckout={handleInitiatePurchase}
            onOpenLegalDoc={handleOpenLegalDoc}
          />
        )}
      </main>

      <Footer
        onOpenCheckout={handleInitiatePurchase}
        onOpenLegalDoc={handleOpenLegalDoc}
        onNavigateSection={handleNavigateLandingSection}
        isShortLanding={isShortLanding || lastLandingPath === '/corta'}
      />

      {(isLongLanding || isShortLanding) && (
        <MobileStickyCta
          mode={isShortLanding ? 'short' : 'long'}
          onOpenCheckout={handleInitiatePurchase}
        />
      )}
    </div>
  );
}
