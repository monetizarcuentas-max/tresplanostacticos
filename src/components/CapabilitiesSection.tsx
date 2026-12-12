import React, { useState } from 'react';

type FilterType = 'todos' | 'plano-01' | 'plano-02' | 'plano-03' | 'bonus';

interface CapabilityItem {
  num: string;
  title: string;
  description: string;
  resourceLabel: string;
  filterKey: Exclude<FilterType, 'todos'>;
  contrast: 'dark' | 'light';
}

const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    title: 'Medir cuánto te cuesta una venta o chat',
    description:
      'Leé el CPA real (costo por resultado) en Web y Mensajes para saber si cada pedido o consulta te deja margen.',
    resourceLabel: 'Plano 03 · Tableros de KPIs',
    filterKey: 'plano-03',
    contrast: 'dark',
  },
  {
    num: '02',
    title: 'Detectar si el creativo frena el scroll o no',
    description:
      'Evaluá el CTR y el rendimiento del gancho inicial para identificar rápido si el problema está en el anuncio.',
    resourceLabel: 'Plano 02 & Plano 03',
    filterKey: 'plano-02',
    contrast: 'light',
  },
  {
    num: '03',
    title: 'Detectar desgaste de público a tiempo',
    description:
      'Cruzá Frecuencia con resultados para frenar la saturación antes de que suba el costo por conversación o compra.',
    resourceLabel: 'Plano 03 · Semáforo de KPIs',
    filterKey: 'plano-03',
    contrast: 'light',
  },
  {
    num: '04',
    title: 'Leer el estado real antes de tocar',
    description:
      'Revisá Entrega (Activa, Aprendizaje, Aprendizaje limitado) y Última edición importante antes de hacer cambios.',
    resourceLabel: 'Plano 01 & Plano 03',
    filterKey: 'plano-01',
    contrast: 'dark',
  },
  {
    num: '05',
    title: 'Separar ruido de tendencia',
    description:
      'Configurá Personalizar columnas, usá Comparar en rangos iguales y Ver gráficos para no apagar campañas por un día aislado.',
    resourceLabel: 'Plano 03 · Diccionario y KPIs',
    filterKey: 'plano-03',
    contrast: 'light',
  },
  {
    num: '06',
    title: 'Estructurar campañas para Web y Mensajes',
    description:
      'Armá testeo controlado en ABO y escalado gradual en CBO conservando Post ID y señal limpia de CAPI.',
    resourceLabel: 'Plano 01 · Arquitectura ABO & CBO',
    filterKey: 'plano-01',
    contrast: 'dark',
  },
  {
    num: '07',
    title: 'Combinar ángulos, 4 niveles y formatos',
    description:
      'Aplicá los 4 niveles de consciencia mezclando Reels, imágenes y carruseles para productos físicos y servicios.',
    resourceLabel: 'Plano 02 · Matriz Creativa',
    filterKey: 'plano-02',
    contrast: 'light',
  },
  {
    num: '08',
    title: 'Convertir conversaciones en cierres reales',
    description:
      'Respondé por WhatsApp e Instagram con consentimiento, agilidad y criterio comercial sin hacer spam ni quemar el precio.',
    resourceLabel: 'Bonus · Guiones WhatsApp & IG',
    filterKey: 'bonus',
    contrast: 'dark',
  },
];

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'todos', label: 'Todos (08)' },
  { key: 'plano-01', label: 'Plano 01' },
  { key: 'plano-02', label: 'Plano 02' },
  { key: 'plano-03', label: 'Plano 03' },
  { key: 'bonus', label: 'Bonus' },
];

export const CapabilitiesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('todos');

  const visibleItems =
    activeFilter === 'todos'
      ? CAPABILITIES
      : CAPABILITIES.filter((item) => item.filterKey === activeFilter);

  return (
    <section id="resolver" className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold text-[#1E40AF] mb-3">
              Qué vas a poder resolver
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
              Ocho decisiones concretas para operar Meta Ads sin improvisar
            </h2>
            <p className="text-base text-[#334155]">
              Cada tarjeta muestra la señal exacta que vas a dominar y el plano donde se resuelve.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
            role="tablist"
            aria-label="Filtrar capacidades por plano"
          >
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 01 - 08 Contrast Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item) => {
            const isDark = item.contrast === 'dark';
            return (
              <div
                key={item.num}
                className={`rounded-2xl p-6 border flex flex-col justify-between transition-colors ${
                  isDark
                    ? 'bg-[#0F172A] text-white border-slate-800'
                    : 'bg-white text-[#0F172A] border-slate-200'
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-2xl font-bold mb-4 ${
                      isDark ? 'text-[#38BDF8]' : 'text-[#1E40AF]'
                    }`}
                  >
                    {item.num}
                  </div>

                  <h3
                    className={`text-lg font-bold leading-snug mb-2.5 ${
                      isDark ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#334155]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`pt-4 mt-6 border-t text-xs font-mono font-semibold ${
                    isDark
                      ? 'border-slate-800 text-slate-300'
                      : 'border-slate-200 text-[#1E40AF]'
                  }`}
                >
                  {item.resourceLabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
