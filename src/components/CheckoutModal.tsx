import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, Sparkles, BookOpen, Check } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialUpsell?: boolean;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ 
  isOpen, 
  onClose,
  initialUpsell = false,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'mercadopago' | 'card'>('mercadopago');
  const [includeUpsell, setIncludeUpsell] = useState<boolean>(initialUpsell);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync upsell choice when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setIncludeUpsell(initialUpsell);
    }
  }, [isOpen, initialUpsell]);

  if (!isOpen) return null;

  const basePrice = 27;
  const upsellPrice = 6;
  const totalPrice = includeUpsell ? (basePrice + upsellPrice).toString() : basePrice.toString();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-[#0F172A] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1E40AF] uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4]"></span>
              <span>Checkout Seguro · Sinergia Digital</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-1">
              Finalizá tu compra
            </h3>
            <div className="text-xs font-mono text-[#1E40AF] font-bold mb-4">
              Acceso inmediato y de por vida · 3 Planos Tácticos PDF + 2 Bonus
            </div>

            {/* Itemized Order Breakdown */}
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#1E40AF]/20 mb-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0F172A]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF]" />
                  <span>El Atajo de Meta Ads (3 Planos PDF + 2 Bonus)</span>
                </div>
                <span className="font-mono text-slate-700">$27 USD</span>
              </div>

              {includeUpsell ? (
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#1E40AF] pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                    <span>Pack Acelerador IA: 50 Hooks + Prompts Maestros (PDF)</span>
                    <button
                      type="button"
                      onClick={() => setIncludeUpsell(false)}
                      className="text-[11px] font-mono text-slate-400 hover:text-red-500 underline cursor-pointer ml-1"
                    >
                      (quitar)
                    </button>
                  </div>
                  <span className="font-mono whitespace-nowrap ml-2">+$6 USD</span>
                </div>
              ) : (
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500">¿Querés sumar 50 Hooks + Prompts Maestros de IA (PDF)?</span>
                  <button
                    type="button"
                    onClick={() => setIncludeUpsell(true)}
                    className="font-bold text-[#1E40AF] hover:underline cursor-pointer font-mono whitespace-nowrap"
                  >
                    + Agregar por $6 USD
                  </button>
                </div>
              )}

              {/* Total Calculation */}
              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wide">
                    Total a pagar (Pago Único)
                  </div>
                  <div className="text-2xl font-black font-mono text-[#0F172A]">
                    ${totalPrice} <span className="text-sm font-sans font-bold text-[#1E40AF]">USD</span>
                  </div>
                </div>
                <div className="text-right text-xs">
                  <span className="font-semibold text-[#1E40AF] bg-[#1E40AF]/10 px-2 py-0.5 rounded font-mono">
                    Devolución 14 días
                  </span>
                  <div className="text-[10px] text-slate-500 mt-1">Sin cobros recurrentes</div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wide mb-1.5">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tu nombre y apellido"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wide mb-1.5">
                  Email para recibir el acceso automático *
                </label>
                <input
                  type="email"
                  required
                  placeholder="tuemail@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wide mb-1.5">
                  WhatsApp (para soporte directo de descarga)
                </label>
                <input
                  type="tel"
                  placeholder="+54 9 11 ..."
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] uppercase tracking-wide mb-2">
                  Método de Pago
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mercadopago')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      paymentMethod === 'mercadopago'
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF] shadow-xs'
                        : 'bg-[#F8FAFC] text-[#334155] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span>Mercado Pago (Moneda Local)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      paymentMethod === 'card'
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF] shadow-xs'
                        : 'bg-[#F8FAFC] text-[#334155] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Tarjeta Crédito / Débito</span>
                  </button>
                </div>
              </div>

              {paymentMethod === 'mercadopago' && (
                <div className="p-3 rounded-xl bg-[#F1F5F9] border border-slate-200 text-xs text-[#334155] flex items-center justify-between">
                  <span>Procesado en tu moneda local al cambio oficial vigente.</span>
                  <span className="font-mono text-[#1E40AF] font-bold">100% Seguro</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 px-6 rounded-xl text-base font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] shadow-lg shadow-[#1E40AF]/20 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>Generando acceso seguro...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pagar ${totalPrice} USD y Empezar Ya</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Cifrado SSL 256-bit</span>
              </span>
              <span>Devolución de 14 días</span>
            </div>
          </div>
        ) : (
          /* Confirmation / Instant Access State */
          <div className="py-4 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#1E40AF]/10 border-2 border-[#1E40AF] flex items-center justify-center text-[#1E40AF] mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[#1E40AF]" />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-[#0F172A] mb-1">
                ¡Acceso Desbloqueado Exitosamente!
              </h3>
              <p className="text-xs sm:text-sm text-[#334155]">
                Hemos enviado las credenciales directas a <strong>{email}</strong>. Todo tu material está disponible:
              </p>
            </div>

            <div className="space-y-2.5 text-left text-xs">
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#1E40AF]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">El Atajo de Meta Ads (3 Planos Tácticos PDF)</div>
                    <div className="text-slate-500">Plano 01 (ABO/CBO) · Plano 02 (Ángulos) · Plano 03 (KPIs)</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#1E40AF]">LISTO</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#1E40AF]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#06B6D4] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">Bonus 01: Guiones de Cierre por WhatsApp e IG</div>
                    <div className="text-slate-500">3 plantillas para calificar, responder "¿Precio?" y seguimiento 24/48 hs</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#06B6D4]">DESCARGAR</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#1E40AF]/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">Bonus 02: Mini App Semáforo de Márgenes</div>
                    <div className="text-slate-500">Margen por pedido, CPA máximo, CPA objetivo y ROAS de equilibrio</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#1E40AF]">ABRIR</span>
              </div>

              {includeUpsell && (
                <div className="p-3.5 rounded-xl bg-blue-50 border border-[#1E40AF] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-[#1E40AF] shrink-0" />
                    <div>
                      <div className="font-bold text-[#0F172A]">Pack Acelerador IA (PDF)</div>
                      <div className="text-slate-500">50 Hooks Probados + Prompts Maestros de IA</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#1E40AF]">INCLUIDO</span>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-[#0F172A] bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Cerrar y volver a la página
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
