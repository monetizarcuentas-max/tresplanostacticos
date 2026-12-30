import React from 'react';
import { Shield, CheckCircle2, TrendingUp, Lock } from 'lucide-react';

export const ResultsAndReviewsSection: React.FC = () => {
  return (
    <section id="resultados-corta" className="py-16 md:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left md:text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold text-[#1E40AF] block mb-2">
            Resultados reales
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight text-balance">
            Así se ve cuando dejas de adivinar en Meta Ads
          </h2>
          <p className="mt-3 text-base text-[#334155] leading-relaxed">
            Métricas reales en ventas de productos físicos y servicios aplicando la estructura de los 3 Planos Tácticos y controlando números con la <strong className="text-[#0F172A]">Calculadora Margen Real</strong>.
          </p>
        </div>

        {/* Caso destacado: Ventas de Mates */}
        <div className="bg-[#000B18] text-white border border-[#1E3A8A] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#38BDF8] mb-2">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>Caso real · Rubro mates y termos</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
                De ventas irregulares a 46 pedidos en 14 días con margen controlado
              </h3>
              <p className="mt-3 text-base text-slate-200 leading-relaxed">
                Con la estructura <strong className="text-white">ABO (Presupuesto por Conjunto de Anuncios)</strong> de 96 horas, se identificó el ángulo ganador y se escaló conservando interacción gracias al <strong className="text-white">Post ID (Identificador Único de Publicación)</strong> y medición limpia vía <strong className="text-white">CAPI (API de Conversiones de Meta)</strong>.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="bg-[#061529] border border-[#1E3A8A] rounded-xl p-4">
                <span className="text-sm text-slate-300 block">Pedidos (14 días)</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1 block">
                  46 ventas
                </span>
              </div>
              <div className="bg-[#061529] border border-[#1E3A8A] rounded-xl p-4">
                <span className="text-sm text-slate-300 block">ROAS</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#38BDF8] tabular-nums mt-1 block">
                  6,8x
                </span>
              </div>
              <div className="bg-[#061529] border border-[#1E3A8A] rounded-xl p-4">
                <span className="text-sm text-slate-300 block">CPA promedio</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums mt-1 block">
                  $4,20 USD
                </span>
              </div>
              <div className="bg-[#061529] border border-emerald-500/40 rounded-xl p-4">
                <span className="text-sm text-slate-300 block">Semáforo Margen</span>
                <span className="text-xl sm:text-2xl font-extrabold text-emerald-400 mt-1 block">
                  Verde · Escalar
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Capturas reales con datos sensibles tapados */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-2xl font-extrabold text-[#0F172A]">
              Capturas verificadas de cuentas y consultas
            </h3>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <Shield className="w-4 h-4 text-[#1E40AF] shrink-0" />
              <span>Datos sensibles de clientes tapados</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Captura 1: Administrador de Anuncios (Mates) */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5 min-w-0">
                  <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">Tienda de Mates · Web</span>
                </div>
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-emerald-700 shrink-0">
                  ACTIVA
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                <img
                  src="/assets/aistudio/captura_mates_compras_19ca6c36.webp"
                  alt="Captura real de Meta Ads para Tienda de Mates: 47 pagos iniciados, $1.699,39 ARS por inicio y ROAS 12,92"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain select-none pointer-events-none"
                />
                <p className="px-2 py-1 text-xs text-slate-500 text-center">Captura original en pesos argentinos</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Fechas</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">Junio 2026 · Día del Padre</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Compras en la web</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">14</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Campaña</span>
                  <span className="font-semibold text-[#0F172A]">Web · Mates CBO</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Pagos iniciados</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Costo por inicio</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">$1,00 USD</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                  <span className="font-bold text-[#0F172A]">ROAS de compras</span>
                  <span className="font-extrabold text-[#1E40AF] tabular-nums">12,92</span>
                </div>
              </div>
            </div>

            {/* Captura 2: Campaña Mensajes WhatsApp — Repuestos para maquinarias agrícolas */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5 min-w-0">
                  <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span className="truncate">Repuestos para maquinarias agrícolas</span>
                </div>
                <span className="font-['JetBrains_Mono',monospace] text-xs font-bold text-emerald-700 shrink-0">
                  VERDE
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                <img
                  src="/assets/aistudio/captura_mensajes_maquinarias_134af69d.webp"
                  alt="Captura real de Meta Ads: 107 conversaciones con mensajes iniciadas para Repuestos para maquinarias agrícolas"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain select-none pointer-events-none"
                />
                <p className="px-2 py-1 text-xs text-slate-500 text-center">Captura original en pesos argentinos</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Conversaciones</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">107 chats</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Costo por chat</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">$0,39 USD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Importe gastado</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">$41,75 USD</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                  <span className="font-bold text-[#0F172A]">Cierre con guion</span>
                  <span className="font-extrabold text-[#1E40AF] tabular-nums">16 turnos</span>
                </div>
              </div>
            </div>

            {/* Captura 3: Caso Ticket Alto sin sitio web (Motos) */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5 min-w-0">
                    <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">Rubro Motos · Sin web</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    TICKET ALTO
                  </span>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                  <img
                    src="/assets/aistudio/captura_motos_mensajes_b0fb8100.webp"
                    alt="Captura real de Meta Ads para Rubro Motos: 205 conversaciones iniciadas, $0,15 USD por chat y $31,32 USD invertidos (captura original en pesos argentinos)"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block object-contain select-none pointer-events-none"
                  />
                  <p className="px-2 py-1 text-xs text-slate-500 text-center">Captura original en pesos argentinos</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Conversaciones (Meta Ads)</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">205 chats</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Costo por chat / Invertido</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">$0,15 / $31,32 USD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Cierre WhatsApp (sin web)</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">3 motos · $60.000 USD</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                  <span className="font-bold text-[#0F172A]">ROAS real (3 motos)</span>
                  <span className="font-extrabold text-emerald-700 tabular-nums">1.915x</span>
                </div>
                <p className="pt-1 text-xs text-slate-500 leading-snug">
                  Se vendieron 3 motos de alta gama de unos US$ 20.000 cada una, US$ 60.000 en total, a partir de consultas calificadas por WhatsApp. En anuncios se invirtieron unos US$ 31. La cuenta: 60.000 ÷ 31,32 = 1.915 veces lo invertido. Es un cálculo nuestro: Meta muestra las conversaciones y el gasto, no las ventas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
