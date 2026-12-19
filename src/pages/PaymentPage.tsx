import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export interface CheckoutOrderData {
  name: string;
  email: string;
  whatsapp: string;
  totalUsd: number;
}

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
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'local'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [localCountry, setLocalCountry] = useState('MX');
  const [localOption, setLocalOption] = useState('transfer');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalUsd = 27;

  const handleCardNumberChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleCardExpiryChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    const formatted =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCardExpiry(formatted);
  };

  const handleCardCvcChange = (value: string) => {
    setCardCvc(value.replace(/\D/g, '').slice(0, 4));
  };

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
          {/* Columna izquierda: Datos + Dodo Payments */}
          <div className="lg:col-span-7">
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

                {/* Casilleros de método de pago (Dodo Payments pendiente de vincular) */}
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
                      <CreditCard className="w-5 h-5 text-[#1E40AF]" />
                      <span>Método de pago</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#1E40AF]">
                      Dodo Payments · Pendiente de vincular
                    </span>
                  </div>

                  {/* Selector de tipo de método */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-white border-[#1E40AF] text-[#0F172A] ring-2 ring-[#1E40AF]/15'
                          : 'bg-white/60 border-slate-200 text-[#475569] hover:border-slate-300'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 text-[#1E40AF] shrink-0" />
                      <span>Tarjeta crédito / débito</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('local')}
                      className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                        paymentMethod === 'local'
                          ? 'bg-white border-[#1E40AF] text-[#0F172A] ring-2 ring-[#1E40AF]/15'
                          : 'bg-white/60 border-slate-200 text-[#475569] hover:border-slate-300'
                      }`}
                    >
                      <Landmark className="w-4 h-4 text-[#1E40AF] shrink-0" />
                      <span>Pago local / Transferencia</span>
                    </button>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-3.5 pt-1">
                      <div>
                        <label
                          htmlFor="checkout-card-number"
                          className="block text-sm font-bold text-[#0F172A] mb-1.5"
                        >
                          Número de tarjeta
                        </label>
                        <div className="relative">
                          <input
                            id="checkout-card-number"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-number"
                            placeholder="0000 0000 0000 0000"
                            value={cardNumber}
                            onChange={(e) => handleCardNumberChange(e.target.value)}
                            className="w-full px-4 py-3 pr-24 text-base font-mono rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                          />
                          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono font-semibold text-slate-400">
                            VISA · MC · AMEX
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="checkout-card-expiry"
                            className="block text-sm font-bold text-[#0F172A] mb-1.5"
                          >
                            Vencimiento
                          </label>
                          <input
                            id="checkout-card-expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="MM/AA"
                            value={cardExpiry}
                            onChange={(e) => handleCardExpiryChange(e.target.value)}
                            className="w-full px-4 py-3 text-base font-mono rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="checkout-card-cvc"
                            className="block text-sm font-bold text-[#0F172A] mb-1.5"
                          >
                            Código de seguridad (CVC)
                          </label>
                          <input
                            id="checkout-card-cvc"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="123"
                            value={cardCvc}
                            onChange={(e) => handleCardCvcChange(e.target.value)}
                            className="w-full px-4 py-3 text-base font-mono rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-holder"
                          className="block text-sm font-bold text-[#0F172A] mb-1.5"
                        >
                          Nombre del titular
                        </label>
                        <input
                          id="checkout-card-holder"
                          type="text"
                          autoComplete="cc-name"
                          placeholder="Como aparece en tu tarjeta"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                      <div>
                        <label
                          htmlFor="checkout-local-country"
                          className="block text-sm font-bold text-[#0F172A] mb-1.5"
                        >
                          País de pago
                        </label>
                        <select
                          id="checkout-local-country"
                          value={localCountry}
                          onChange={(e) => setLocalCountry(e.target.value)}
                          className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                        >
                          <option value="MX">México (MXN)</option>
                          <option value="CO">Colombia (COP)</option>
                          <option value="AR">Argentina (ARS)</option>
                          <option value="CL">Chile (CLP)</option>
                          <option value="PE">Perú (PEN)</option>
                          <option value="ES">España (EUR)</option>
                          <option value="US">Estados Unidos (USD)</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-local-option"
                          className="block text-sm font-bold text-[#0F172A] mb-1.5"
                        >
                          Medio preferido
                        </label>
                        <select
                          id="checkout-local-option"
                          value={localOption}
                          onChange={(e) => setLocalOption(e.target.value)}
                          className="w-full px-4 py-3 text-base rounded-xl bg-white border border-slate-300 text-[#0F172A] focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                        >
                          <option value="transfer">Transferencia bancaria / SPEI</option>
                          <option value="wallet">Apple Pay / Google Pay</option>
                          <option value="cash">Efectivo en punto de pago</option>
                          <option value="pse">PSE / Débito local</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-[#475569] leading-relaxed">
                    Vista previa de campos para Dodo Payments: ningún dato de tarjeta se almacena ni se cobra todavía. Al confirmar pasas directo a la página de gracias para probar el recorrido completo.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl text-base font-extrabold text-[#0F172A] bg-gradient-to-r from-[#FBBF24] to-[#F97316] hover:from-[#FCD34D] hover:to-[#FB923C] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>
                    {isSubmitting
                      ? 'Confirmando pedido...'
                      : `Finalizar pedido · $${totalUsd} USD`}
                  </span>
                </button>
              </form>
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
