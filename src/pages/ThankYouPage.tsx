import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const PURCHASE_TRACKED_KEY = 'sinergia_purchase_tracked_el_atajo';
const WHOP_PACK_URL = 'https://whop.com/sinergia-digital-fad3/pack-acelerador-ia';

interface ThankYouPageProps {
  onBackToHome: () => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ onBackToHome }) => {
  const hasCheckedTracking = useRef(false);

  useEffect(() => {
    if (hasCheckedTracking.current) return;
    hasCheckedTracking.current = true;

    const cameFromWhop = document.referrer.toLowerCase().includes('whop.com');
    if (!cameFromWhop) return;

    let alreadyTracked = false;
    try {
      alreadyTracked = window.localStorage.getItem(PURCHASE_TRACKED_KEY) === '1';
    } catch {
      alreadyTracked = false;
    }
    if (alreadyTracked) return;

    const win = window as Window & {
      fbq?: (...args: unknown[]) => void;
    };
    if (typeof win.fbq === 'function') {
      win.fbq('track', 'Purchase', {
        value: 27,
        currency: 'USD',
        content_name: 'El Atajo de Meta Ads',
      });
    }

    try {
      window.localStorage.setItem(PURCHASE_TRACKED_KEY, '1');
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, []);

  const handleScrollToNextSteps = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('proximos-pasos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
          <div className="text-center space-y-3 pb-6 border-b border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="text-sm font-mono font-semibold text-[#1E40AF]">
              Compra confirmada · $27 USD
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              ¡Gracias por tu compra!
            </h1>

            <p className="text-base text-[#334155] max-w-xl mx-auto leading-relaxed">
              Whop te envía el acceso a tu correo. Si no lo ves en unos minutos, revisa spam o promociones.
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
            </div>
          </div>

          {/* Tarjeta destacada siempre visible para sumar el Pack Acelerador IA */}
          <div className="rounded-2xl border-2 border-[#F59E0B] bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7]/45 to-white p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#B45309] uppercase tracking-wider">
                Complemento exclusivo · Pago único
              </span>
              <span className="font-mono text-lg font-extrabold text-[#0F172A]">
                $6 USD
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                Antes de irte: suma el Pack Acelerador IA por $6 USD
              </h2>
              <p className="mt-1.5 text-base text-[#334155] leading-relaxed">
                50 hooks y prompts maestros para crear tus anuncios más rápido. Pago único.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <a
                href={WHOP_PACK_URL}
                className="w-full py-4 px-6 rounded-xl text-base sm:text-lg font-extrabold text-[#0F172A] bg-gradient-to-r from-[#FBBF24] to-[#F97316] hover:from-[#FCD34D] hover:to-[#FB923C] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)] transition-all flex items-center justify-center gap-2.5"
              >
                <span>Agregar el Pack por $6 USD</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </a>

              <div className="text-center">
                <a
                  href="#proximos-pasos"
                  onClick={handleScrollToNextSteps}
                  className="text-sm font-medium text-slate-500 hover:text-[#0F172A] underline underline-offset-4 transition-colors"
                >
                  No, gracias
                </a>
              </div>
            </div>
          </div>

          <div
            id="proximos-pasos"
            className="rounded-2xl bg-[#0F172A] text-white p-6 space-y-4"
          >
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
