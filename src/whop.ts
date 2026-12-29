// Pago de Whop incrustado en el sitio + eventos del píxel de Meta.
export const PLAN_ATAJO = 'plan_QyxU4qsY1p97l'; // El Atajo de Meta Ads · 27 USD
export const PLAN_PACK = 'plan_Rjd279K8DbqAh'; // Pack Acelerador IA · 6 USD
export const WHOP_ATAJO_URL = 'https://whop.com/sinergia-digital-fad3/el-atajo-de-meta-ads';
export const WHOP_PACK_URL = 'https://whop.com/sinergia-digital-fad3/pack-acelerador-ia';

const SCRIPT_URL = 'https://cdn.whop.com/elements/amber/elements.js';
const PAGO_KEY = 'sinergia_ultimo_pago';
const EVENTOS_KEY = 'sinergia_eventos_enviados';
const CARRITO_KEY = 'sinergia_compra_con_pack'; // Sumó el Pack en el mismo pago
const PACK_KEY = 'sinergia_pack_comprado'; // Compró el Pack después, aparte

/* eslint-disable @typescript-eslint/no-explicit-any */
type WhopWindow = Window & {
  WhopElements?: (options: Record<string, unknown>) => any;
  fbq?: (...args: unknown[]) => void;
};

let scriptPromise: Promise<void> | null = null;

const loadScript = (): Promise<void> => {
  if ((window as WhopWindow).WhopElements) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        script.remove();
        reject(new Error('No se pudo cargar el pago'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
};

interface MountOptions {
  target: HTMLElement;
  plans: string[];
  returnPath: string;
  onReady: () => void;
  onError: () => void;
}

/** Dibuja el formulario de pago dentro de `target`. Devuelve la función que lo quita. */
export const mountWhopCheckout = ({ target, plans, returnPath, onReady, onError }: MountOptions) => {
  let cancelled = false;
  let checkout: any = null;

  // Un pago anterior no debe contar para este
  try {
    window.sessionStorage.removeItem(PAGO_KEY);
    // Recuerda si el último pago armado lleva Atajo + Pack. El cobro aparte del Pack no lo toca.
    if (plans.includes(PLAN_ATAJO)) {
      if (plans.includes(PLAN_PACK)) window.sessionStorage.setItem(CARRITO_KEY, '1');
      else window.sessionStorage.removeItem(CARRITO_KEY);
    }
  } catch {
    // Sin sessionStorage
  }

  loadScript()
    .then(() => {
      if (cancelled) return;
      const whop = (window as WhopWindow).WhopElements!({
        locale: 'es',
        skipPixel: true,
        appearance: {
          theme: { appearance: 'light', accentColor: 'blue', grayColor: 'slate' },
          classes: {
            'whop-CheckoutPayButton': {
              backgroundColor: '#F59E0B',
              color: '#0F172A',
              fontWeight: '800',
              borderRadius: '12px',
            },
          },
        },
      });
      checkout = whop.checkout.create({
        items: plans.map((plan) => ({ plan, quantity: 1 })),
        returnUrl: `${window.location.origin}${returnPath}`,
        onComplete: (result: { result: string; paymentId?: string }) => {
          if (result.result !== 'payment' || !result.paymentId) return;
          try {
            window.sessionStorage.setItem(PAGO_KEY, result.paymentId);
          } catch {
            // Sin sessionStorage: la página de gracias usa los datos de la dirección
          }
          // La compra se cuenta acá, con el pago confirmado, aunque Whop no vuelva con datos a la página de gracias.
          // Mismo identificador que usan las páginas de gracias: cada pago se envía una sola vez.
          if (plans.includes(PLAN_ATAJO)) trackPurchase(result.paymentId);
          if (plans.includes(PLAN_PACK)) trackUpsell(result.paymentId);
        },
      });
      checkout.create('checkout', { onReady, onError }).mount(target);
    })
    .catch(() => {
      if (!cancelled) onError();
    });

  return () => {
    cancelled = true;
    checkout?.destroy();
  };
};

/** Identificador del pago confirmado, o null si la visita no viene de un pago. */
export const getConfirmedPayment = (): string | null => {
  const params = new URLSearchParams(window.location.search);
  const status = params.get('status');
  if (status && status !== 'succeeded') return null;
  const fromUrl = params.get('payment');
  if (status === 'succeeded' && fromUrl?.startsWith('pay_')) return fromUrl;
  try {
    const stored = window.sessionStorage.getItem(PAGO_KEY);
    if (stored) return stored;
  } catch {
    // Sin sessionStorage
  }
  return document.referrer.toLowerCase().includes('whop.com') ? 'desde-whop' : null;
};

const leer = (key: string): boolean => {
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};

/** El Pack entró en el mismo pago que El Atajo. */
export const sumoPackEnElPago = (): boolean => leer(CARRITO_KEY);

/** Ya tiene el Pack: no hay que volver a ofrecérselo. */
export const yaTienePack = (): boolean => leer(CARRITO_KEY) || leer(PACK_KEY);

export const marcarPackComprado = () => {
  try {
    window.sessionStorage.setItem(PACK_KEY, '1');
  } catch {
    // Sin sessionStorage
  }
};

const yaEnviado = (id: string): boolean => {
  try {
    return (JSON.parse(window.localStorage.getItem(EVENTOS_KEY) || '[]') as string[]).includes(id);
  } catch {
    return false;
  }
};

/** Envía un evento al píxel una sola vez por pago. */
const sendOnce = (kind: 'track' | 'trackCustom', name: string, value: number, content: string, payment: string) => {
  const id = `${name}_${payment}`;
  let sent: string[] = [];
  try {
    sent = JSON.parse(window.localStorage.getItem(EVENTOS_KEY) || '[]');
  } catch {
    sent = [];
  }
  if (sent.includes(id)) return;
  const { fbq } = window as WhopWindow;
  if (typeof fbq !== 'function') return;
  fbq(kind, name, { value, currency: 'USD', content_name: content }, { eventID: id });
  try {
    window.localStorage.setItem(EVENTOS_KEY, JSON.stringify([...sent, id]));
  } catch {
    // Sin localStorage
  }
};

export const trackPurchase = (payment: string) => {
  // Un pago que fue solo del Pack no es una compra de El Atajo, aunque Whop devuelva a /gracias
  if (yaEnviado(`Upsell_${payment}`) && !yaEnviado(`Purchase_${payment}`)) return;
  // Valor cobrado de verdad: 33 si sumó el Pack en el mismo pago
  sendOnce('track', 'Purchase', sumoPackEnElPago() ? 33 : 27, 'El Atajo de Meta Ads', payment);
};

export const trackUpsell = (payment: string) =>
  sendOnce('trackCustom', 'Upsell', 6, 'Pack Acelerador IA', payment);
