import React from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';

interface OfferBreakdownProps {
  onOpenCheckout: () => void;
}

export const OfferBreakdown: React.FC<OfferBreakdownProps> = ({ onOpenCheckout }) => {
  return (
    <section id="contenido" className="py-16 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left md:text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-sm font-bold text-[#1E40AF] block mb-2">
            Todo lo que incluye tu acceso
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight text-balance">
            Los 3 Planos Tácticos PDF + 2 Bonus incluidos
          </h2>
          <p className="mt-4 text-base text-[#334155] leading-relaxed">
            Mapas visuales listos para tener abiertos al lado de tu Administrador de Anuncios, aplicables tanto para productos físicos como para servicios. Conviene que conozcas lo básico de la plataforma para copiarlos en 45 minutos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* PLANO 01 */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#1E40AF]/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF] uppercase tracking-wider">
                  PLANO 01 · PDF
                </span>
                <span className="text-sm font-bold text-slate-400 tabular-nums">
                  Valor: <span className="line-through">$29 USD</span>
                </span>
              </div>

              <div className="bg-[#000B18] rounded-xl p-4 mb-5 flex items-center justify-center">
                <img
                  src="/assets/aistudio/mockup_plano_1_372c48c8.webp"
                  alt="Tapa del Plano 01 — Arquitectura Exacta ABO y CBO"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-36 h-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]"
                />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                Arquitectura Exacta ABO y CBO
              </h3>
              <p className="text-base text-[#0F172A] font-semibold leading-snug mb-2">
                Resuelve cómo estructurar tus campañas sin superponer públicos ni quemar presupuesto.
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Testeo ordenado durante 96 horas en <strong className="text-[#0F172A]">ABO (Presupuesto por Conjunto de Anuncios)</strong> y escalamiento progresivo del 2% en <strong className="text-[#0F172A]">CBO (Presupuesto a Nivel de Campaña)</strong>.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 text-sm font-semibold text-[#1E40AF]">
              Web y WhatsApp · Productos y servicios
            </div>
          </div>

          {/* PLANO 02 */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#1E40AF]/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF] uppercase tracking-wider">
                  PLANO 02 · PDF
                </span>
                <span className="text-sm font-bold text-slate-400 tabular-nums">
                  Valor: <span className="line-through">$24 USD</span>
                </span>
              </div>

              <div className="bg-[#000B18] rounded-xl p-4 mb-5 flex items-center justify-center">
                <img
                  src="/assets/aistudio/mockup_plano_2_70d8de03.webp"
                  alt="Tapa del Plano 02 — Matriz de Ángulos, Niveles y Creativos"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-36 h-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]"
                />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                Matriz de Ángulos y Banco Creativo
              </h3>
              <p className="text-base text-[#0F172A] font-semibold leading-snug mb-2">
                Resuelve qué decir y mostrar en cada anuncio para frenar el scroll y vender.
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Cómo separar conjuntos por ángulo (Dolor, Deseo, Objeción, Diferencial) usando Reels, imágenes y carruseles con ejemplos listos, conservando prueba social con <strong className="text-[#0F172A]">Post ID (Identificador Único de Publicación)</strong>.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 text-sm font-semibold text-[#1E40AF]">
              Creativos · Ejemplos reales para copiar
            </div>
          </div>

          {/* PLANO 03 */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-[#1E40AF]/40 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF] uppercase tracking-wider">
                  PLANO 03 · PDF
                </span>
                <span className="text-sm font-bold text-slate-400 tabular-nums">
                  Valor: <span className="line-through">$24 USD</span>
                </span>
              </div>

              <div className="bg-[#000B18] rounded-xl p-4 mb-5 flex items-center justify-center">
                <img
                  src="/assets/aistudio/mockup_plano_3_dab7ee0a.webp"
                  alt="Tapa del Plano 03 — Tableros de KPIs y Semáforos de Decisión"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-36 h-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.85)]"
                />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                Tableros de KPIs y Semáforos
              </h3>
              <p className="text-base text-[#0F172A] font-semibold leading-snug mb-2">
                Resuelve qué tocar exactamente en tu cuenta sin apagar campañas por ansiedad.
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Lectura en 2 minutos de tus <strong className="text-[#0F172A]">KPIs (Indicadores Clave de Rendimiento)</strong>: <strong className="text-[#0F172A]">CTR (Porcentaje de Clics en el Anuncio)</strong>, <strong className="text-[#0F172A]">CPA (lo que te cuesta cada venta)</strong> y <strong className="text-[#0F172A]">ROAS (Retorno sobre la Inversión Publicitaria)</strong>.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 text-sm font-semibold text-[#1E40AF]">
              Métricas · Semáforo Verde, Ámbar y Rojo
            </div>
          </div>
        </div>

        {/* BONUS 1 Y BONUS 2 */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-32 shrink-0 bg-[#000B18] rounded-xl p-2.5 flex items-center justify-center">
                <img
                  src="/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp"
                  alt="Tapa del Bonus 1 — Guiones de Cierre por WhatsApp e Instagram"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-24 h-auto object-contain drop-shadow-lg"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF]">
                    BONUS 1 · PDF
                  </span>
                  <span className="text-sm text-slate-400 line-through tabular-nums">$19 USD</span>
                  <span className="text-sm font-extrabold text-[#1E40AF]">GRATIS</span>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Guiones de Cierre WhatsApp e IG
                </h3>
                <p className="mt-1.5 text-base font-semibold text-[#0F172A] leading-snug">
                  Resuelve cómo responder consultas para cerrar ventas por chat sin sonar insistente.
                </p>
                <p className="mt-2 text-base text-[#334155] leading-relaxed">
                  Secuencias listas para copiar, pegar y responder mensajes entrantes con fluidez para convertir consultas en pedidos pagos.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-200/80 text-sm font-semibold text-[#1E40AF]">
              Incluido en tu descarga PDF
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-32 shrink-0 bg-[#000B18] rounded-xl p-2.5 flex items-center justify-center">
                <img
                  src="/assets/aistudio/mockup_calculadora_blanca_afd39669.webp"
                  alt="Vista previa del Bonus 2 — Mini App «Tu Límite por Venta»"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-28 h-auto object-contain drop-shadow-lg"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF]">
                    BONUS 2 · MINI APP WEB
                  </span>
                  <span className="text-sm text-slate-400 line-through tabular-nums">$29 USD</span>
                  <span className="text-sm font-extrabold text-[#1E40AF]">GRATIS</span>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Mini App «Tu Límite por Venta»
                </h3>
                <p className="mt-1.5 text-base font-semibold text-[#0F172A] leading-snug">
                  Controla tus márgenes con un semáforo real de decisión antes de escalar.
                </p>
                <p className="mt-2 text-base text-[#334155] leading-relaxed">
                  Calculas tu margen real por pedido, tu CPA máximo, tu CPA objetivo y tu ROAS de equilibrio para saber cuándo escalar, optimizar o apagar tus anuncios.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-200/80 text-sm font-semibold text-[#1E40AF]">
              Acceso inmediato online · Mini App Web incluida
            </div>
          </div>
        </div>

        {/* Bloque de Precio Destacado */}
        <div className="mt-12 md:mt-16 bg-[#F8FAFC] border-2 border-[#1E40AF] rounded-2xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-[#1E40AF] uppercase tracking-wider block mb-2">
                EL ATAJO DE META ADS · ACCESO INMEDIATO
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight text-balance">
                Llévate todo el sistema hoy y para siempre
              </h3>
              <p className="mt-3 text-slate-700 text-base font-medium leading-relaxed">
                Los 3 Planos Tácticos PDF en alta resolución más los dos bonus sin cargo, aplicables a ventas en sitio web (incluyendo lectura estable con <strong className="text-[#0F172A]">CAPI (API de Conversiones de Meta)</strong>) y mensajes a WhatsApp.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-base text-slate-700 font-medium">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Plano 01: Arquitectura ABO y CBO</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Plano 02: Ángulos y creativos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Plano 03: KPIs y semáforos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Bonus 1: Guiones WhatsApp e IG</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Bonus 2: Mini App «Tu Límite por Venta»</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0" />
                  <span>Garantía de devolución de 14 días</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 text-center shadow-sm">
              <div className="text-sm font-bold text-slate-600 mb-1 tabular-nums">
                Valor total $125 USD
              </div>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight tabular-nums">
                  Hoy $27 <span className="text-lg font-bold text-slate-500">USD</span>
                </span>
              </div>
              <div className="text-sm text-slate-600 font-semibold mt-1.5">
                Pago único · Sin suscripciones ni cuotas
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[13px] sm:text-sm text-left">
                <div className="flex items-center justify-between gap-2 whitespace-nowrap text-slate-600">
                  <span className="font-medium truncate">
                    3 Planos PDF (<span className="line-through text-slate-400">$29 + $24 + $24</span>)
                  </span>
                  <span className="shrink-0 tabular-nums font-semibold text-slate-400 line-through">$77 USD</span>
                </div>
                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="text-slate-700 font-semibold truncate">Bonus 1: Guiones WhatsApp e IG</span>
                  <span className="shrink-0 tabular-nums">
                    <span className="text-slate-400 line-through mr-1">$19</span>
                    <span className="font-extrabold text-[#1E40AF]">GRATIS</span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="text-slate-700 font-semibold truncate">Bonus 2: Mini App «Tu Límite por Venta»</span>
                  <span className="shrink-0 tabular-nums">
                    <span className="text-slate-400 line-through mr-1">$29</span>
                    <span className="font-extrabold text-[#1E40AF]">GRATIS</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                data-primary-cta="true"
                onClick={onOpenCheckout}
                className="mt-6 w-full py-4 px-5 text-base font-extrabold text-[#0F172A] bg-gradient-to-r from-[#FBBF24] to-[#F97316] hover:from-[#FCD34D] hover:to-[#FB923C] active:scale-[0.98] transition-all rounded-lg shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Quiero los planos + bonus por $27 USD</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-[#1E40AF]" /> Con tarjeta o en tu moneda local, pago seguro con Whop
                </span>
                <span className="text-slate-300">·</span>
                <span>Descarga inmediata</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
