import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyCta } from './components/MobileStickyCta';
import { LegalDocumentView, type LegalDocType } from './components/LegalDocumentView';
import { LongLandingPage } from './pages/LongLandingPage';
import { ShortLandingPage } from './pages/ShortLandingPage';
import { PaymentPage } from './pages/PaymentPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { ThankYouPackPage } from './pages/ThankYouPackPage';
import { sumoPackEnElPago } from './whop';

type PageRoute =
  | 'home'
  | 'larga'
  | 'corta'
  | 'pago'
  | 'pago-pack'
  | 'gracias'
  | 'gracias-pack'
  | LegalDocType;

type LandingPath = '/' | '/larga' | '/corta';

// Si sumó el Pack al pagar y Whop lo devuelve a /gracias, se lo lleva a la página de compra completa
const redirigirCompraCompleta = () => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path !== 'gracias' || !sumoPackEnElPago()) return;
  if (/[?&]status=(failed|canceled)/.test(window.location.search)) return;
  const params = new URLSearchParams(window.location.search);
  params.set('compra', 'completa');
  window.history.replaceState(null, '', `/gracias-pack?${params.toString()}`);
};

const getRouteFromLocation = (): PageRoute => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (path === 'larga') return 'larga';
  if (path === 'corta') return 'corta';
  // Un pago rechazado o cancelado vuelve al formulario, nunca a la página de gracias
  const paymentFailed = /[?&]status=(failed|canceled)/.test(window.location.search);
  if (paymentFailed && path === 'gracias') return 'pago';
  if (paymentFailed && path === 'gracias-pack') {
    return window.location.search.includes('compra=completa') ? 'pago' : 'pago-pack';
  }

  if (path === 'pago-pack') return 'pago-pack';
  if (path === 'pago' || path === 'checkout') return 'pago';
  if (path === 'gracias') return 'gracias';
  if (path === 'gracias-pack') return 'gracias-pack';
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
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => {
    redirigirCompraCompleta();
    return getRouteFromLocation();
  });
  const [lastLandingPath, setLastLandingPath] = useState<LandingPath>(() => {
    const initial = getRouteFromLocation();
    return getLandingPathFromRoute(initial) ?? '/';
  });
  const hasFiredInitiateCheckoutRef = useRef(false);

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
    if (!hasFiredInitiateCheckoutRef.current) {
      hasFiredInitiateCheckoutRef.current = true;
      const win = window as Window & {
        fbq?: (...args: unknown[]) => void;
      };
      if (typeof win.fbq === 'function') {
        win.fbq('track', 'InitiateCheckout', { value: 27, currency: 'USD' });
      }
    }

    navigateToPath('/pago', 'pago');
  };

  const isLegalRoute =
    activeRoute === 'privacidad' || activeRoute === 'terminos' || activeRoute === 'garantias';
  const isLongLanding = activeRoute === 'home' || activeRoute === 'larga';
  const isShortLanding = activeRoute === 'corta';

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#334155] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Encabezado superior no fijo */}
      <Navbar onNavigateHome={() => handleNavigateLandingSection()} />

      <main className="flex-1">
        {isLegalRoute ? (
          <LegalDocumentView
            docType={activeRoute}
            onBack={handleBackToLanding}
            onSelectDoc={handleOpenLegalDoc}
          />
        ) : activeRoute === 'pago' ? (
          <PaymentPage key="atajo" mode="atajo" onBack={handleBackToLanding} />
        ) : activeRoute === 'pago-pack' ? (
          <PaymentPage
            key="pack"
            mode="pack"
            onBack={() => navigateToPath('/gracias', 'gracias')}
          />
        ) : activeRoute === 'gracias' ? (
          <ThankYouPage onBackToHome={handleBackToLanding} />
        ) : activeRoute === 'gracias-pack' ? (
          <ThankYouPackPage
            onBackToThanks={() => navigateToPath('/gracias', 'gracias')}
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
