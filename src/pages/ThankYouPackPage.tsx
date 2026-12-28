import React, { useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getConfirmedPayment, marcarPackComprado, trackPurchase, trackUpsell } from '../whop';


interface ThankYouPackPageProps {
  onBackToThanks: () => void;
}

export const ThankYouPackPage: React.FC<ThankYouPackPageProps> = ({
  onBackToThanks,
}) => {
  useEffect(() => {
    const payment = getConfirmedPayment();
    if (!payment) return;
    // Pagó todo junto: se cuentan los $27 del Atajo y, aparte, los $6 del Pack
    if (window.location.search.includes('compra=completa')) trackPurchase(payment);
    trackUpsell(payment);
    marcarPackComprado();
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
          <div className="text-center space-y-3 pb-6 border-b border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="text-sm font-mono font-semibold text-[#1E40AF]">
              Compra completa confirmada · Pack Acelerador IA incluido
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight text-balance">
              ¡Listo! Tu compra completa está confirmada
            </h1>

            <p className="text-base text-[#334155] max-w-xl mx-auto leading-relaxed">
              Whop te envía el acceso a tu correo. Si no lo ves en unos minutos, revisa spam o promociones.
            </p>
            <a
              href="/guia-acceso-a-tus-productos.pdf"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-extrabold text-white bg-[#1E40AF] hover:bg-[#1D3A9E] transition-colors"
            >
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>Cómo entrar a tus productos</span>
            </a>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Tu pack completo incluido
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

              <div className="p-4 rounded-xl bg-amber-50/70 border-2 border-[#F59E0B] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#D97706] shrink-0" />
                  <div>
                    <div className="font-bold text-[#0F172A]">
                      Pack Acelerador IA (50 hooks y prompts maestros)
                    </div>
                    <div className="text-[#334155]">
                      50 hooks y prompts maestros para crear tus anuncios más rápido
                    </div>
                  </div>
                </div>
                <span className="font-mono font-extrabold text-[#B45309] shrink-0">
                  Nuevo
                </span>
              </div>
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
                  Whop te envía el acceso a tu correo. Si no lo ves en unos minutos, revisa spam o promociones.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  Tienes 14 días para pedir la devolución, con capturas de tu campaña armada y activa al menos 4 días. Escribe a{' '}
                  <strong className="text-white">hola@sinergiadigital.agency</strong>.
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-3 text-center">
            <p className="text-base text-[#334155] leading-relaxed">
              Aplicar los planos por tu cuenta está incluido en tu compra. Pero si quieres que yo revise tus anuncios o que me encargue de administrarlos, entonces agenda una llamada conmigo y vemos tu caso.
            </p>
            <a
              href="https://calendly.com/sinergiadigitalinteligente/20min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-base font-bold text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4"
            >
              Agendar una llamada
            </a>
          </div>
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={onBackToThanks}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-[#0F172A] bg-[#F1F5F9] hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a /gracias</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
