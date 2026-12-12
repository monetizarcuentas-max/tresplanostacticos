import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onOpenCheckout: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenCheckout }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: '¿Para quién es «El Atajo de Meta Ads»?',
      a: 'Para dueños de negocio, marcas de e-commerce, prestadores de servicios y emprendedores que ya pautan o quieren lanzar en Meta Ads con criterio claro, sin perder semanas en cursos largos en video.',
    },
    {
      q: '¿Sirve tanto para Ventas al Sitio Web como para Mensajes?',
      a: 'Sí. El Plano 01 cubre ambas arquitecturas por separado: Ventas Web (con señal CAPI y Post ID) y Mensajes a WhatsApp o Instagram Direct, junto con los guiones del Bonus para cerrar chats.',
    },
    {
      q: '¿Cómo se aplica en la práctica?',
      a: 'Abrís los 3 Planos Tácticos PDF al lado de tu Administrador de Anuncios. Configurás la estructura ABO/CBO (Plano 01), elegís tus ángulos y 12 anuncios (Plano 02), evaluás Entrega, Comparar, CPA y CTR (Plano 03) y validás tus números con la Mini App Semáforo de Márgenes.',
    },
    {
      q: '¿Qué pasa con el upsell opcional de +$6 USD?',
      a: 'Al hacer clic en «Quiero el atajo ahora · $27 USD» se abre una ventana opcional que ofrece el Pack de 50 Hooks Probados + Prompts Maestros de IA por +$6 USD extra (total $33 USD). Podés sumarlo o seguir solo con el acceso de $27 USD en un clic.',
    },
    {
      q: '¿Cómo funciona el acceso y el pago?',
      a: 'Es un pago único de $27 USD (en tu moneda local vía Mercado Pago o tarjeta). Apenas se acredita, recibís en tu correo los enlaces de descarga directa y acceso de por vida.',
    },
    {
      q: '¿Qué cubre la Garantía de Implementación Real?',
      a: 'Como descargás los PDFs de forma permanente, no hay reembolso monetario, pero si implementás los 3 planos durante al menos 4 días con el presupuesto recomendado y necesitás destrabar métricas, tenés una auditoría 1 a 1 de 20 minutos sin cargo.',
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-xs font-mono font-semibold text-[#1E40AF] mb-3">
            Preguntas frecuentes
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance">
            Dudas directas, respuestas cortas
          </h2>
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
                  <div className="pb-5 pr-8 text-sm sm:text-base text-[#334155] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final CTA Strip */}
        <div className="rounded-2xl bg-[#0F172A] text-white p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              Empezá a operar Meta Ads con criterio hoy
            </h3>
            <p className="text-sm text-slate-300">
              3 Planos Tácticos PDF + 2 Bonus incluidos · Pago único de $27 USD.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCheckout}
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-[#1E40AF] hover:bg-[#2563EB] rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Quiero el atajo ahora · $27 USD</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};
