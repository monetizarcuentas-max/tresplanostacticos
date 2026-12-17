import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CreditCard,
  ImageIcon,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

export interface CheckoutOrderData {
  name: string;
  email: string;
  whatsapp: string;
  includeUpsell: boolean;
  totalUsd: number;
}

export interface EditableCheckoutReviewSlot {
  id: string;
  /** Ruta de la foto o captura en /assets/aistudio/... cuando la cargues */
  imageSrc: string;
  imageAlt: string;
  /** Frase corta del cliente (déjala vacía hasta cargar tu reseña real) */
  quote: string;
  /** Nombre del cliente */
  name: string;
  /** Qué vende su negocio */
  business: string;
}

/**
 * BLOQUE EDITABLE DE 3 RESEÑAS CORTAS PARA /pago
 * Completa los campos imageSrc, quote, name y business con tus capturas y frases reales.
 */
const EDITABLE_CHECKOUT_REVIEWS: EditableCheckoutReviewSlot[] = [
  {
    id: 'resena-1',
    imageSrc: '',
    imageAlt: '',
    quote: '',
    name: '',
    business: '',
  },
  {
    id: 'resena-2',
    imageSrc: '',
    imageAlt: '',
    quote: '',
    name: '',
    business: '',
  },
  {
    id: 'resena-3',
    imageSrc: '',
    imageAlt: '',
    quote: '',
    name: '',
    business: '',
  },
];

interface PaymentPageProps {
  onBack: () => void;
  onCompleteOrder: (order: CheckoutOrderData) => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({
  onBack,
  onCompleteOrder,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [includeUpsell, setIncludeUpsell] = useState(false);
  const [upsellImgError, setUpsellImgError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const basePrice = 27;
  const upsellPrice = 6;
  const totalUsd = includeUpsell ? basePrice + upsellPrice : basePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onCompleteOrder({
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        includeUpsell,
        totalUsd,
      });
    }, 450);
  };

  return (
    <section className="py-10 sm:py-14 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Barra superior de regreso y paso */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#334155] hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la página anterior</span>
          </button>

          <div className="flex items-center gap-2 text-sm font-mono text-[#1E40AF] font-semibold">
            <span>1. Checkout</span>
            <span aria-hidden="true" className="text-slate-300">→</span>
            <span className="text-slate-500 font-normal">2. Página de gracias</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Columna izquierda: Datos + complemento opcional + Dodo Payments + 3 espacios de reseña */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
              <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-1">
                Acceso inmediato · Pago único
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight mb-2">
                Finaliza tu compra
              </h1>
              <p className="text-base text-[#334155] leading-relaxed mb-6">
                Completa tus datos para enviarte el acceso a los 3 Planos PDF y los 2 Bonus incluidos.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-sm font-bold text-[#0F172A] mb-1.5"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="Tu nombre y apellido"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-sm font-bold text-[#0F172A] mb-1.5"
                  >
                    Email para recibir los accesos *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    placeholder="tuemail@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-whatsapp"
                    className="block text-sm font-bold text-[#0F172A] mb-1.5"
                  >
                    WhatsApp (opcional)
                  </label>
                  <input
                    id="checkout-whatsapp"
                    type="tel"
                    placeholder="+52 55 1234 5678"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                  />
                </div>

                {/* Complemento opcional integrado */}
                <div
                  className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                    includeUpsell
                      ? 'bg-blue-50/70 border-[#1E40AF]'
                      : 'bg-[#F8FAFC] border-slate-200'
                  }`}
                >
                  <label className="flex items-start gap-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeUpsell}
                      onChange={(e) => setIncludeUpsell(e.target.checked)}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF] cursor-pointer shrink-0"
                    />

                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
                      {!upsellImgError && (
                        <img
                          src="/assets/aistudio/upsell_hooks_prompts_a8ebaadb.webp"
                          alt="Pack Acelerador IA: 50 Hooks y Prompts Maestros"
                          decoding="async"
                          onError={() => setUpsellImgError(true)}
                          className="h-20 w-auto object-contain shrink-0 drop-shadow-[0_8px_14px_rgba(15,23,42,0.16)]"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-sm font-bold text-[#1E40AF]">
                            <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                            <span>Sumar Pack Acelerador IA</span>
                          </span>
                          <span className="font-mono text-sm font-bold text-[#0F172A]">
                            +$6 USD
                          </span>
                        </div>
                        <p className="text-sm text-[#334155] leading-snug">
                          50 hooks probados + prompts maestros para armar tus 12 anuncios en menos de 10 minutos.
                        </p>
                      </div>
                    </div>
                  </label>
                </div>

                {/* Pasarela Dodo Payments pendiente de vinculación */}
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                      <CreditCard className="w-5 h-5 text-[#1E40AF]" />
                      <span>Dodo Payments</span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#1E40AF]">
                      Pendiente de vincular
                    </span>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Los cobros con tarjeta y moneda local se procesarán mediante <strong>Dodo Payments</strong>. Mientras vinculamos la pasarela, al confirmar pasas directo a la página de gracias para probar el recorrido completo.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl text-base font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>
                    {isSubmitting
                      ? 'Confirmando pedido...'
                      : `Finalizar pedido · $${totalUsd} USD`}
                  </span>
                </button>
              </form>

              {/* Bloque preparado debajo del botón de pagar para cargar 3 reseñas cortas */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E40AF]">
                    Reseñas de compradores
                  </h2>
                  <span className="text-xs text-slate-500 font-medium">
                    Espacio para 3 reseñas cortas
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {EDITABLE_CHECKOUT_REVIEWS.map((slot, index) => (
                    <article
                      key={slot.id}
                      className="rounded-xl bg-[#F8FAFC] border border-dashed border-slate-300 p-3.5 flex flex-col justify-between gap-3"
                    >
                      {slot.imageSrc ? (
                        <img
                          src={slot.imageSrc}
                          alt={slot.imageAlt || `Reseña ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-24 object-cover rounded-lg border border-slate-200"
                        />
                      ) : (
                        <div className="w-full h-20 rounded-lg bg-white border border-slate-200 flex flex-col items-center justify-center gap-1 text-slate-400">
                          <ImageIcon className="w-5 h-5" />
                          <span className="text-[11px] font-mono">Foto / captura {index + 1}</span>
                        </div>
                      )}

                      <p className="text-xs text-[#334155] leading-snug italic">
                        {slot.quote || '«Frase corta del comprador aquí»'}
                      </p>

                      <div className="pt-2 border-t border-slate-200/80 text-xs">
                        <div className="font-bold text-[#0F172A]">
                          {slot.name || `Nombre ${index + 1}`}
                        </div>
                        <div className="text-[#1E40AF] font-medium">
                          {slot.business || 'Qué vende'}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha: Resumen de pedido con ambos bonos tachados + GRATIS */}
          <aside className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm text-slate-300 pb-4 mb-4 border-b border-slate-800">
                <span className="font-semibold">Resumen de tu acceso</span>
                <span className="font-mono font-bold text-[#38BDF8]">Pago único</span>
              </div>

              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start justify-between gap-3">
                  <span className="flex items-start gap-2 text-slate-200">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>El Atajo de Meta Ads (3 Planos Tácticos PDF)</span>
                  </span>
                  <span className="font-mono font-bold text-white shrink-0">$27 USD</span>
                </li>

                <li className="flex items-start justify-between gap-3">
                  <span className="flex items-start gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>Bonus 01 · Guiones de cierre WhatsApp e IG</span>
                  </span>
                  <span className="font-mono shrink-0 flex items-center gap-1.5 tabular-nums">
                    <span className="text-slate-400 line-through">$19 USD</span>
                    <span className="font-extrabold text-emerald-400">GRATIS</span>
                  </span>
                </li>

                <li className="flex items-start justify-between gap-3">
                  <span className="flex items-start gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>Bonus 02 · Mini App «Tu Límite por Venta»</span>
                  </span>
                  <span className="font-mono shrink-0 flex items-center gap-1.5 tabular-nums">
                    <span className="text-slate-400 line-through">$29 USD</span>
                    <span className="font-extrabold text-emerald-400">GRATIS</span>
                  </span>
                </li>

                {includeUpsell && (
                  <li className="flex items-start justify-between gap-3 pt-2 border-t border-slate-800">
                    <span className="flex items-start gap-2 text-[#38BDF8] font-medium">
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>Pack Acelerador IA (50 hooks + prompts)</span>
                    </span>
                    <span className="font-mono font-bold text-white shrink-0">+$6 USD</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-baseline justify-between">
              <div>
                <div className="text-sm text-slate-400">Total (Pago único)</div>
                <div className="text-3xl font-black font-mono text-white">
                  ${totalUsd} <span className="text-base font-bold text-[#38BDF8]">USD</span>
                </div>
              </div>
              <span className="text-sm font-medium text-emerald-400">
                Sin abonos mensuales
              </span>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Entrega automática por correo al confirmar</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Garantía de 7 días</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
