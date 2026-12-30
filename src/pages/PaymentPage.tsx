import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react';
import {
  PLAN_ATAJO,
  PLAN_PACK,
  WHOP_ATAJO_URL,
  WHOP_PACK_URL,
  mountWhopCheckout,
} from '../whop';

interface PaymentPageProps {
  /** 'atajo': compra principal. 'pack': solo el Pack, para quien ya compró. */
  mode: 'atajo' | 'pack';
  onBack: () => void;
}

const INCLUDED = [
  'Plano 01 · Estructura ABO y CBO',
  'Plano 02 · Ángulos y 12 anuncios',
  'Plano 03 · KPIs y semáforos',
  'Bonus 01 · Guiones de cierre',
  'Bonus 02 · Calculadora Margen Real',
];

export const PaymentPage: React.FC<PaymentPageProps> = ({ mode, onBack }) => {
  const isPackOnly = mode === 'pack';
  const [addPack, setAddPack] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const containerRef = useRef<HTMLDivElement>(null);
  const paymentFailed = /[?&]status=(failed|canceled)/.test(window.location.search);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    setState('loading');
    const target = document.createElement('div');
    container.replaceChildren(target);
    return mountWhopCheckout({
      target,
      plans: isPackOnly ? [PLAN_PACK] : addPack ? [PLAN_ATAJO, PLAN_PACK] : [PLAN_ATAJO],
      returnPath: isPackOnly
        ? '/gracias-pack'
        : addPack
          ? '/gracias-pack?compra=completa'
          : '/gracias',
      onReady: () => setState('ready'),
      onError: () => setState('error'),
    });
  }, [addPack, isPackOnly]);

  const items = isPackOnly
    ? ['50 hooks y prompts maestros para crear tus anuncios']
    : addPack
      ? [...INCLUDED, 'Pack Acelerador IA · 50 hooks y prompts maestros']
      : INCLUDED;
  const total = isPackOnly ? 6 : addPack ? 33 : 27;

  return (
    <section className="py-8 sm:py-12 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#334155] hover:text-[#0F172A] transition-colors cursor-pointer mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
              <h1 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                {isPackOnly ? 'Suma el Pack Acelerador IA' : 'Finaliza tu compra'}
              </h1>

              <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                {items.map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#334155]">Total, pago único</span>
                <span className="text-2xl font-extrabold text-[#0F172A]">${total} USD</span>
              </div>
            </div>

            {!isPackOnly && (
              <label className="flex items-start gap-3 rounded-2xl border-2 border-[#F59E0B] bg-[#FFFBEB] p-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addPack}
                  onChange={(e) => setAddPack(e.target.checked)}
                  className="w-5 h-5 mt-0.5 shrink-0 accent-[#1E40AF] cursor-pointer"
                />
                <span>
                  <span className="block font-extrabold text-[#0F172A]">
                    Agregar el Pack Acelerador IA por $6 USD
                  </span>
                  <span className="block mt-1 text-sm text-[#334155] leading-relaxed">
                    50 hooks y prompts maestros para crear tus anuncios más rápido.
                  </span>
                </span>
              </label>
            )}

            <p className="flex items-start gap-2 text-sm text-[#334155]">
              <ShieldCheck className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
              <span>Whop procesa el pago de forma segura. Sinergia Digital no ve los datos de tu tarjeta.</span>
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-xs">
            {paymentFailed && (
              <p role="alert" className="mb-4 rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-800">
                El pago no se completó y no quedó confirmado. Puedes intentarlo otra vez o usar otra tarjeta.
              </p>
            )}

            {state === 'loading' && (
              <p className="flex items-center gap-2 text-sm text-[#334155] pb-4">
                <Lock className="w-4 h-4 text-[#1E40AF]" />
                <span>Cargando el pago seguro…</span>
              </p>
            )}

            {state === 'error' && (
              <p role="alert" className="text-base text-[#334155] pb-4">
                El formulario de pago no cargó.{' '}
                <a
                  href={isPackOnly ? WHOP_PACK_URL : WHOP_ATAJO_URL}
                  className="font-bold text-[#1E40AF] underline underline-offset-4"
                >
                  Paga desde la página de Whop
                </a>
              </p>
            )}

            <div ref={containerRef} />
          </div>
        </div>
      </div>
    </section>
  );
};
