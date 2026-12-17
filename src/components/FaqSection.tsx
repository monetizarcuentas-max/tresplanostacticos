import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onOpenCheckout: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenCheckout }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: '¿Necesito experiencia previa para aplicar los planos?',
      a: 'Conviene conocer lo básico del Administrador de Anuncios (dónde entrar y qué botón tocas al crear una campaña), sin necesitar conocimientos técnicos avanzados. Está pensado para dueños de tiendas en línea y negocios de mensajes que quieren operar con criterio sin pagarle a una agencia.',
    },
    {
      q: '¿Sirve tanto para ventas en sitio web como para mensajes?',
      a: 'Sí. El Plano 01 separa paso a paso la arquitectura para Ventas Web con CAPI (API de conversiones de Meta) y la arquitectura para Mensajes a WhatsApp o Instagram, además de incluir los guiones para cerrar chats.',
    },
    {
      q: '¿Hay devolución de dinero?',
      a: 'No. Como recibes y descargas los 3 planos en PDF y el acceso completo de forma inmediata y para siempre, no realizamos devoluciones de dinero. En su lugar tienes nuestra Garantía de Implementación Real: si dejas rodar tu campaña 4 días siguiendo los planos y necesitas ayuda, agendamos una revisión 1 a 1 de 20 minutos sin cargo.',
    },
    {
      q: '¿Cómo se aplica en la práctica sin ver horas de video?',
      a: 'Abres el plano correspondiente al lado de tu pantalla: armas la campaña con el Plano 01, defines tus 12 anuncios con el Plano 02 y lees las métricas del semáforo con el Plano 03 junto a la Mini App «Tu Límite por Venta».',
    },
    {
      q: '¿Qué es el agregado opcional de +$6 USD?',
      a: 'En la página de checkout puedes marcar la opción para sumar el Pack Acelerador IA (50 ganchos probados + prompts maestros para redactar tus 12 anuncios en menos de 10 minutos) por +$6 USD extra, o continuar solo con los $27 USD.',
    },
    {
      q: '¿Cómo pago y cuánto tarda en llegar?',
      a: 'Es un pago único de $27 USD que pagas en el checkout con tarjeta o en tu moneda local vía Dodo Payments. En cuanto se confirma, recibes el acceso automático en tu correo electrónico.',
    },
  ];

  return (
    <section id="faq" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Preguntas frecuentes
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Dudas frecuentes antes de empezar
          </h2>
          <p className="text-base text-[#334155]">
            <strong className="font-semibold text-[#1E40AF]">Toca una pregunta para ver la respuesta</strong> completa.
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200 mb-12">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-[#1E40AF] transition-colors"
                >
                  <span className="text-base sm:text-lg font-bold text-[#0F172A]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#1E40AF] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pb-5 pr-4 sm:pr-8 text-base text-[#334155] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Cierre Final CTA */}
        <div className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5">
              Deja tus campañas andando con criterio hoy
            </h3>
            <p className="text-base text-slate-300">
              3 Planos Tácticos PDF + Guiones + Mini App «Tu Límite por Venta» · $27 USD pago único.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCheckout}
            className="w-full sm:w-auto px-6 py-4 text-base font-bold text-white bg-[#1E40AF] hover:bg-[#2563EB] rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Quiero los 3 planos · $27 USD</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};
