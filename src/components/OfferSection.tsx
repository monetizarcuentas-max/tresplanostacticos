import React, { useState } from 'react';
import { ArrowRight, Check, CreditCard, Lock, Zap } from 'lucide-react';

interface OfferSectionProps {
  onOpenCheckout: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onOpenCheckout }) => {
  const [upsellImgError, setUpsellImgError] = useState(false);
  const includedItems = [
    {
      code: 'Plano 01',
      title: 'Arquitectura ABO y CBO (Web y Mensajes)',
      detail: 'Reglas de testeo de 96 h, escalado gradual, Post ID y señal CAPI.',
    },
    {
      code: 'Plano 02',
      title: 'Matriz de Ángulos + Planilla de 12 Anuncios',
      detail: '4 niveles de consciencia y combinación de Reels, imágenes y carruseles.',
    },
    {
      code: 'Plano 03',
      title: 'Tableros de KPIs + Diccionario de Términos',
      detail: 'Personalizar columnas, Comparar, Ver gráficos, Entrega y semáforo de decisión.',
    },
    {
      code: 'Bonus 01',
      title: 'Guiones de Cierre por WhatsApp e Instagram',
      detail: 'Plantillas ágiles para calificar con consentimiento, responder el precio y seguir sin spam.',
    },
    {
      code: 'Bonus 02',
      title: 'Mini App Semáforo Real de Márgenes',
      detail: 'Calculá margen real por pedido, CPA máximo, CPA objetivo y ROAS de equilibrio para escalar, optimizar o apagar.',
    },
  ];

  return (
    <section id="oferta" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono font-semibold text-[#1E40AF] mb-3">
            Acceso inmediato · Pago único
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Todo el sistema por $27 USD, sin suscripciones
          </h2>
            <p className="text-base text-[#334155]">
              Descargás los 3 Planos Tácticos PDF y accedés a los 2 Bonus operativos en el acto para aplicarlos hoy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Columna Izquierda: Resumen de lo incluido */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#0F172A] pb-4 mb-5 border-b border-slate-200 flex items-center justify-between">
                  <span>Qué incluye tu acceso</span>
                  <span className="text-[#1E40AF]">5 recursos incluidos</span>
                </div>

              <div className="divide-y divide-slate-200">
                {includedItems.map((item) => (
                  <div key={item.code} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#1E40AF] w-20 shrink-0 pt-0.5">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-200 text-xs font-mono text-[#334155] flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1E40AF]" />
                <span>Sirve para Productos Físicos y Servicios</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1E40AF]" />
                <span>Acceso de por vida</span>
              </span>
            </div>
          </div>

          {/* Columna Derecha: Bloque de compra contrastante ($27 USD) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white border border-slate-800 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-4 mb-6 border-b border-slate-800">
                <span>El Atajo de Meta Ads</span>
                <span className="text-[#38BDF8] font-bold">Pago único</span>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2.5 mb-2">
                  <span className="text-5xl font-black font-mono text-white tracking-tight">
                    $27
                  </span>
                  <span className="text-base font-mono font-bold text-[#38BDF8]">
                    USD
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Un solo pago. Sin cuotas mensuales ni cargos ocultos. Incluye los 3 Planos Tácticos PDF + Guiones de cierre + Mini App Semáforo de Márgenes.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full py-4 px-6 rounded-xl text-sm sm:text-base font-bold text-white bg-[#1E40AF] hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2.5 cursor-pointer mb-5"
              >
                <span>Quiero el atajo ahora · $27 USD</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                En el siguiente paso vas a poder elegir si querés sumar el Pack Acelerador IA (50 Hooks + Prompts) por +$6 USD opcionales o continuar solo con los $27 USD.
              </p>

              {/* Mockup del Upsell integrado debajo de la mención */}
              {!upsellImgError && (
                <div className="flex items-center gap-4 py-3 mb-4 border-t border-slate-800/80">
                  <img
                    src="/assets/aistudio/upsell_hooks_prompts_a8ebaadb.webp"
                    alt="Mockup 3D del Pack Acelerador IA: 50 Hooks Probados + Prompts Maestros de IA"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setUpsellImgError(true)}
                    className="h-32 sm:h-36 w-auto object-contain shrink-0 drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]"
                  />
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] font-bold text-[#38BDF8]">
                      Opcional en el siguiente paso · +$6 USD
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">
                      Pack Acelerador IA: 50 Hooks + Prompts Maestros
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">
                      Generá tus 12 anuncios (4 ángulos × 4 niveles) en menos de 10 minutos.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-slate-800 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Pagás en tu moneda local vía Mercado Pago o tarjeta</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Entrega automática por correo al confirmar</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Incluye Garantía de Implementación y Auditoría 1 a 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
