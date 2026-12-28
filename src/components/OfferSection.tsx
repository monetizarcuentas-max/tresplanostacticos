import React, { useState } from 'react';
import { ArrowRight, Check, CreditCard, Lock, Zap, BookOpen } from 'lucide-react';

interface OfferSectionProps {
  onOpenCheckout: () => void;
}

const floatingMockups = [
  {
    id: 'plano-1',
    src: '/assets/aistudio/mockup_plano_1_372c48c8.webp',
    alt: 'Plano 01 PDF — Arquitectura Exacta ABO y CBO',
    wrapperClass:
      'left-[1%] sm:left-[0%] top-[4%] w-[39%] sm:w-[38%] z-10 -rotate-6 mockup-float-1',
  },
  {
    id: 'plano-2',
    src: '/assets/aistudio/mockup_plano_2_70d8de03.webp',
    alt: 'Plano 02 PDF — Ángulos, Niveles y Creativos que Venden',
    wrapperClass:
      'left-[30%] top-[-2%] w-[41%] sm:w-[40%] z-20 rotate-1 mockup-float-2',
  },
  {
    id: 'plano-3',
    src: '/assets/aistudio/mockup_plano_3_dab7ee0a.webp',
    alt: 'Plano 03 PDF — Tableros de KPIs y Semáforos de Decisión',
    wrapperClass:
      'right-[1%] sm:right-[0%] top-[5%] w-[39%] sm:w-[38%] z-10 rotate-6 mockup-float-3',
  },
  {
    id: 'bonus-1',
    src: '/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp',
    alt: 'Bonus 1 — Guiones de Cierre por WhatsApp e Instagram',
    wrapperClass:
      'left-[4%] sm:left-[5%] bottom-[1%] w-[40%] sm:w-[39%] z-30 -rotate-3 mockup-float-4',
  },
  {
    id: 'bonus-2',
    src: '/assets/aistudio/mockup_calculadora_blanca_afd39669.webp',
    alt: 'Bonus 2 — Mini App «Tu Límite por Venta»',
    wrapperClass:
      'right-[1%] sm:right-[0%] bottom-[-3%] w-[51%] sm:w-[51%] z-40 rotate-2 mockup-float-5',
  },
];

export const OfferSection: React.FC<OfferSectionProps> = ({ onOpenCheckout }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
                          <span className="font-mono text-sm font-bold text-slate-400 line-through">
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
                <div className="text-sm font-mono font-semibold text-slate-300 mb-1">
                  Valor total $125 USD
                </div>
                <div className="flex items-baseline gap-2.5 mb-2">
                  <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                    Hoy $27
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
                className="w-full py-4 px-6 rounded-xl text-base font-extrabold text-[#0F172A] bg-gradient-to-r from-[#FBBF24] to-[#F97316] hover:from-[#FCD34D] hover:to-[#FB923C] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.55)] transition-all flex items-center justify-center gap-2.5 cursor-pointer mb-6"
              >
                <span>Quiero los 3 planos · $27 USD</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {/* Escenario de mockups flotantes (mismo pack del hero de /corta) */}
              <div className="relative flex items-center justify-center py-2 mb-4">
                <div className="relative w-full max-w-[380px] h-[270px] sm:h-[310px] mx-auto">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#38BDF8]/15 to-[#A855F7]/25 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] aspect-square rounded-full border border-[#38BDF8]/15"
                  />

                  {floatingMockups.map((mockup) => (
                    <div
                      key={mockup.id}
                      className={`absolute ${mockup.wrapperClass} transition-transform duration-300 hover:scale-[1.04] hover:z-50`}
                    >
                      <img
                        src={mockup.src}
                        alt={mockup.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.8)]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-800 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Pagas con tarjeta o en tu moneda local, pago seguro con Whop</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Entrega automática por correo al confirmar</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Devolución de 14 días</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
