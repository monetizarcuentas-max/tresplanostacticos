import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import type { CheckoutOrderData } from './PaymentPage';

interface ThankYouPageProps {
  order: CheckoutOrderData | null;
  onBackToHome: () => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({
  order,
  onBackToHome,
}) => {
  const email = order?.email;
  const includeUpsell = Boolean(order?.includeUpsell);
  const totalUsd = order?.totalUsd ?? 27;

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
          <div className="text-center space-y-3 pb-6 border-b border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="text-sm font-mono font-semibold text-[#1E40AF]">
              Pedido confirmado · ${totalUsd} USD
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              ¡Gracias por tu compra{order?.name ? `, ${order.name.split(' ')[0]}` : ''}!
            </h1>

            <p className="text-base text-[#334155] max-w-xl mx-auto leading-relaxed">
              {email ? (
                <>
                  Cuando se confirme el pago en <strong>Dodo Payments</strong>, recibirás el acceso completo en{' '}
                  <strong className="text-[#0F172A]">{email}</strong>.
                </>
              ) : (
                <>
                  Cuando se confirme el pago en <strong>Dodo Payments</strong>, recibirás el acceso completo en tu correo electrónico.
                </>
              )}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Tu pack incluido
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-[#1E40AF] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">
                      El Atajo de Meta Ads (3 Planos Tácticos PDF)
                    </div>
                    <div className="text-[#334155]">
                      Plano 01 (ABO y CBO) · Plano 02 (Ángulos y 12 anuncios) · Plano 03 (KPIs y semáforos)
                    </div>
                  </div>
                </div>
                <span className="font-mono font-bold text-[#1E40AF] shrink-0">PDF</span>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#06B6D4] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">
                      Bonus 01 · Guiones de cierre por WhatsApp e Instagram
                    </div>
                    <div className="text-[#334155]">
                      Plantillas de respuesta rápida, precio y seguimiento 24/48 hs
                    </div>
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-700 shrink-0">Incluido</span>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#1E40AF] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">
                      Bonus 02 · Mini App «Tu Límite por Venta»
                    </div>
                    <div className="text-[#334155]">
                      Margen real por pedido, CPA máximo, CPA objetivo y ROAS de equilibrio
                    </div>
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-700 shrink-0">Incluido</span>
              </div>

              {includeUpsell && (
                <div className="p-4 rounded-xl bg-blue-50/70 border border-[#1E40AF]/40 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-[#1E40AF] shrink-0" />
                    <div>
                      <div className="font-bold text-[#0F172A]">
                        Pack Acelerador IA (50 hooks + prompts maestros)
                      </div>
                      <div className="text-[#334155]">
                        Complemento opcional sumado en el checkout
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-[#1E40AF] shrink-0">+$6 USD</span>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F172A] text-white p-6 space-y-4">
            <div className="text-sm font-mono font-bold text-[#38BDF8]">
              Próximos pasos
            </div>
            <div className="space-y-3 text-base text-slate-200">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  Revisa tu bandeja de entrada (y Promociones o Spam por si acaso) para descargar tus planos.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  Si dejas correr tu campaña 4 días siguiendo los planos y los números no mejoran, escríbenos dentro de los 7 días a{' '}
                  <strong className="text-white">hola@sinergiadigital.agency</strong> para coordinar tu revisión 1 a 1.
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-[#0F172A] bg-[#F1F5F9] hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la página principal</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
