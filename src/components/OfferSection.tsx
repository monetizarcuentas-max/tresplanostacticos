import React, { useState } from 'react';
import { ArrowRight, Check, CreditCard, Lock, Zap, BookOpen } from 'lucide-react';

interface OfferSectionProps {
  onOpenCheckout: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onOpenCheckout }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [upsellImgError, setUpsellImgError] = useState(false);

  const includedPieces = [
    {
      code: 'Plano 01',
      title: 'Arquitectura exacta para Ventas Web y Mensajes',
      value: '$29 USD',
      isBonus: false,
      imageSrc: '/assets/aistudio/mockup_plano_1_372c48c8.webp',
      imageAlt: 'Mockup Plano 01: Arquitectura exacta ABO y CBO',
    },
    {
      code: 'Plano 02',
      title: 'Matriz de ángulos, 4 niveles y planilla de 12 anuncios',
      value: '$24 USD',
      isBonus: false,
      imageSrc: '/assets/aistudio/mockup_plano_2_70d8de03.webp',
      imageAlt: 'Mockup Plano 02: Ángulos, niveles y creativos que venden',
    },
    {
      code: 'Plano 03',
      title: 'Tableros de KPIs, semáforos y diccionario en español',
      value: '$24 USD',
      isBonus: false,
      imageSrc: '/assets/aistudio/mockup_plano_3_dab7ee0a.webp',
      imageAlt: 'Mockup Plano 03: Tableros de KPIs y semáforos de decisión',
    },
    {
      code: 'Bonus 01',
      title: 'Guiones de cierre por WhatsApp e Instagram (PDF)',
      value: '$19 USD',
      isBonus: true,
      imageSrc: '/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp',
      imageAlt: 'Mockup Bonus 01: Guiones de cierre por WhatsApp e Instagram',
    },
    {
      code: 'Bonus 02',
      title: 'Mini App «Tu Límite por Venta»',
      value: '$29 USD',
      isBonus: true,
      imageSrc: '/assets/aistudio/mockup_calculadora_blanca_afd39669.webp',
      imageAlt: 'Mockup Bonus 02: Mini App Tu Límite por Venta',
    },
  ];

  const handleImageError = (code: string) => {
    setFailedImages((prev) => ({ ...prev, [code]: true }));
  };

  return (
    <section id="oferta" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Acceso inmediato · Pago único
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Todo el sistema listo para aplicar hoy por $27 USD
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Accedes a los 3 planos tácticos en PDF y recibes sin cargo los 2 bonos operativos en tu correo apenas se confirma el pago.
          </p>
        </div>

        {/* Bloque de valor por pieza + tarjeta de compra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Columna Izquierda: Valor por pieza con sus imágenes */}
          <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-sm font-bold text-[#0F172A] pb-4 mb-4 border-b border-slate-200 flex items-center justify-between gap-2">
                <span>Valor real por pieza</span>
                <span className="font-mono text-[#1E40AF]">Valor total: $125 USD</span>
              </div>

              <div className="divide-y divide-slate-200">
                {includedPieces.map((item) => {
                  const hasFailed = failedImages[item.code];
                  return (
                    <div
                      key={item.code}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3 sm:gap-4"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        {/* Miniatura del mockup real de la pieza */}
                        <div className="w-12 h-16 sm:w-14 sm:h-18 rounded-lg bg-white border border-slate-200/80 p-1 flex items-center justify-center shrink-0">
                          {!hasFailed ? (
                            <img
                              src={item.imageSrc}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              decoding="async"
                              onError={() => handleImageError(item.code)}
                              className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(15,23,42,0.16)]"
                            />
                          ) : (
                            <BookOpen className="w-5 h-5 text-[#1E40AF]" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="font-mono text-sm font-bold text-[#1E40AF] mb-0.5">
                            {item.code}
                          </div>
                          <div className="text-base font-bold text-[#0F172A] leading-snug">
                            {item.title}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {item.isBonus ? (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 font-mono text-sm">
                            <span className="text-slate-400 line-through">{item.value}</span>
                            <span className="font-extrabold text-emerald-700">GRATIS</span>
                          </div>
                        ) : (
                          <span className="font-mono text-sm font-bold text-[#334155]">
                            {item.value}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-200 space-y-2 text-sm text-[#334155]">
              <p className="leading-relaxed">
                <strong className="font-bold text-[#0F172A]">Experiencia previa:</strong> conviene conocer lo básico del Administrador de Anuncios (dónde entrar y qué botón tocas al crear una campaña), sin necesitar conocimientos técnicos avanzados.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-medium text-[#0F172A] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Sirve para productos físicos y servicios</span>
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Acceso de por vida</span>
                </span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Precio y botón */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-sm text-slate-300 pb-4 mb-5 border-b border-slate-800">
                <span>El Atajo de Meta Ads</span>
                <span className="font-mono text-[#38BDF8] font-bold">Pago único</span>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2.5 mb-2">
                  <span className="text-slate-400 line-through font-mono text-lg">$125</span>
                  <span className="text-5xl font-black font-mono text-white tracking-tight">
                    $27
                  </span>
                  <span className="text-base font-mono font-bold text-[#38BDF8]">
                    USD
                  </span>
                </div>
                <p className="text-base text-slate-300 leading-relaxed">
                  Un solo pago, sin cuotas ni abonos mensuales. Incluye los 3 planos tácticos y los 2 bonos completos.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full py-4 px-6 rounded-xl text-base font-bold text-white bg-[#1E40AF] hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2.5 cursor-pointer mb-5"
              >
                <span>Quiero los 3 planos · $27 USD</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                En el siguiente paso podrás sumar opcionalmente el Pack Acelerador IA (50 hooks probados + prompts maestros) por +$6 USD o seguir solo con los $27 USD.
              </p>

              {/* Mockup del Upsell integrado */}
              {!upsellImgError && (
                <div className="flex items-center gap-4 py-3 mb-4 border-t border-slate-800/80">
                  <img
                    src="/assets/aistudio/upsell_hooks_prompts_a8ebaadb.webp"
                    alt="Mockup 3D del Pack Acelerador IA: 50 Hooks Probados + Prompts Maestros"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setUpsellImgError(true)}
                    className="h-28 sm:h-32 w-auto object-contain shrink-0 drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]"
                  />
                  <div className="space-y-1">
                    <div className="font-mono text-sm font-bold text-[#38BDF8]">
                      Opcional · +$6 USD
                    </div>
                    <div className="text-base font-bold text-white leading-snug">
                      Pack Acelerador IA: 50 hooks y prompts maestros
                    </div>
                    <p className="text-sm text-slate-300 leading-snug">
                      Arma tus 12 anuncios completos en menos de 10 minutos.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-slate-800 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Pagas con tarjeta o en tu moneda local vía Dodo Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Entrega automática por correo al confirmar</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Garantía de 7 días</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
