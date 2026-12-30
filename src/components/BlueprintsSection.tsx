import React, { useState } from 'react';
import { Check, BookOpen, CheckCircle2, Calculator, Eye } from 'lucide-react';

interface BlueprintItem {
  num: string;
  format: string;
  title: string;
  summary: string;
  mockupSrc: string;
  mockupAlt: string;
  bullets: string[];
  insideTitle: string;
  insideMeta: string;
  insideColumns: { heading: string; rows: string[] }[];
  insideFooter: string;
}

export const BlueprintsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeViews, setActiveViews] = useState<Record<string, 'cover' | 'inside'>>({});

  const blueprints: BlueprintItem[] = [
    {
      num: 'Plano 01',
      format: 'PDF · 10 págs.',
      title: 'Arquitectura exacta ABO y CBO',
      summary:
        'Las 2 únicas campañas rentables (Web y Mensajes) para probar sin quemar presupuesto ni reiniciar el aprendizaje.',
      mockupSrc: '/assets/aistudio/mockup_plano_1_372c48c8.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 01: Arquitectura Exacta ABO y CBO de Sinergia Digital',
      bullets: [
        'Montaje separado para Ventas Web (Píxel/CAPI — API de conversiones de Meta) y Mensajes (WhatsApp/IG) con segmentación Abierta Advantage+.',
        'Testeo ABO bajo la Regla 96 h: 3–4 conjuntos × 4 formatos sin editar mientras pasa el aprendizaje.',
        'Semáforo Día 4 y paso a CBO migrando ganadores por Post ID (identificador único de publicación) con la Regla del 2% diario.',
      ],
      insideTitle: 'Hoja abierta · Testeo ABO y escala CBO',
      insideMeta: '10 págs.',
      insideColumns: [
        {
          heading: '1. Testeo ABO (Regla 96 h)',
          rows: [
            'Web (Píxel/CAPI) o Mensajes (WA/IG)',
            '3–4 conjuntos (1 ángulo) × 4 formatos',
            'Abierta Advantage+ · 0 ediciones 4 días',
          ],
        },
        {
          heading: '2. Semáforo Día 4 y escala CBO',
          rows: [
            'Verde (≥2–3 ventas) → Post ID a CBO',
            'Ámbar (1,1–1,4x CPA) → podar 1–2 piezas',
            'Rojo (≥1,5x CPA o CTR <0,8%) → pausar',
          ],
        },
      ],
      insideFooter: 'Escala segura: Regla del 2% diario (máx. +15–20% c/48–72 h)',
    },
    {
      num: 'Plano 02',
      format: 'PDF · 10 págs.',
      title: 'Ángulos, 4 niveles y 12 anuncios',
      summary:
        'Deja de subir piezas al azar: combina ángulo psicológico, nivel de consciencia y formato exacto.',
      mockupSrc: '/assets/aistudio/mockup_plano_2_70d8de03.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 02: Ángulos, Niveles y Creativos que Venden de Sinergia Digital',
      bullets: [
        '4 Ángulos (Dolor, Deseo, Objeción, Diferencial) cruzados con 4 Niveles: Curiosidad, Mecanismo, Prueba y Oferta.',
        'Reel 15–25s (gancho 0–3s), Carrusel de 4–5 slides e Imagen estática con Regla 70/30.',
        'Matriz lista de 12 anuncios (3 conjuntos × 4 piezas) más protocolo operativo para WhatsApp/IG.',
      ],
      insideTitle: 'Hoja abierta · Fórmula y matriz de 12 piezas',
      insideMeta: '10 págs.',
      insideColumns: [
        {
          heading: '4 Ángulos × 4 Niveles de Consciencia',
          rows: [
            '01 Curiosidad → 02 Mecanismo',
            '03 Prueba → 04 Oferta Directa',
            'Dolor, Deseo, Objeción y Diferencial',
          ],
        },
        {
          heading: 'Producción y protocolo WA/IG',
          rows: [
            'Reel 15–25s: 0–3s Gancho → prueba → CTA',
            'Imagen Regla 70/30 (70% foto limpia)',
            'Chat: responder 5–15 min · ventana 24 h',
          ],
        },
      ],
      insideFooter: 'Matriz lista: 3 conjuntos ABO × 4 formatos (Reel, Imagen, Carrusel, Oferta)',
    },
    {
      num: 'Plano 03',
      format: 'PDF · 9 págs.',
      title: 'Tableros de KPIs y semáforos',
      summary:
        'Lee el Embudo de 4 Estaciones en minutos y ten claro qué reparar primero según tus números reales.',
      mockupSrc: '/assets/aistudio/mockup_plano_3_dab7ee0a.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 03: Tableros de KPIs y Semáforos de Decisión de Sinergia Digital',
      bullets: [
        'Vista de 12 columnas «El Atajo» y método en 2 pasos (4–7 días + Comparar y Ver gráficos).',
        'Semáforos exactos para Web y Mensajes con umbrales de CTR (porcentaje de clics en el anuncio), Clics→Pagos, Pagos→Compras y Cierre.',
        'Árbol de diagnóstico («Qué hacer si...») y rutina de control de 15 minutos por semana.',
      ],
      insideTitle: 'Hoja abierta · Semáforos y 12 columnas',
      insideMeta: '9 págs.',
      insideColumns: [
        {
          heading: 'Semáforos Web y Mensajes',
          rows: [
            'Web: CTR >1,5% · Clic→Pago >10–15%',
            'Web: Pago→Compra >40–50% · ROAS >3,5x',
            'Chat: Frec. 1,0–2,2 · Cierre >15–20%',
          ],
        },
        {
          heading: 'Árbol «Qué hacer si...» y rutina',
          rows: [
            '1° Creativo → 2° Destino → 3° Checkout',
            '2 pasos: 4–7 d + Comparar / Ver gráficos',
            'Rutina Lunes a Domingo (15 min/semana)',
          ],
        },
      ],
      insideFooter: 'Embudo 4 Estaciones: Atención → Interés → Intención → Rentabilidad',
    },
  ];

  const handleImageError = (num: string) => {
    setFailedImages((prev) => ({ ...prev, [num]: true }));
  };

  const setView = (num: string, view: 'cover' | 'inside') => {
    setActiveViews((prev) => ({ ...prev, [num]: view }));
  };

  return (
    <section id="planos" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Qué trae cada plano
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Mira cada plano y cómo son sus hojas por dentro
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Sin teoría grabada. Toca el botón en cada tarjeta para alternar entre la portada y una hoja abierta de muestra.
          </p>
        </div>

        {/* 3 Blueprint Cards con vista de Portada y Hoja por dentro */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {blueprints.map((item) => {
            const hasFailed = failedImages[item.num];
            const currentView = activeViews[item.num] || 'cover';

            return (
              <div
                key={item.num}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
                    <span className="font-mono text-sm font-bold text-[#1E40AF]">
                      {item.num}
                    </span>
                    <span className="font-mono text-sm text-slate-500">
                      {item.format}
                    </span>
                  </div>

                  {/* Controles Portada / Hoja por dentro */}
                  <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl mb-4">
                    <button
                      type="button"
                      onClick={() => setView(item.num, 'cover')}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        currentView === 'cover'
                          ? 'bg-[#0F172A] text-white'
                          : 'text-[#334155] hover:text-[#0F172A]'
                      }`}
                    >
                      Portada
                    </button>
                    <button
                      type="button"
                      onClick={() => setView(item.num, 'inside')}
                      className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                        currentView === 'inside'
                          ? 'bg-[#1E40AF] text-white'
                          : 'text-[#1E40AF] hover:bg-slate-50'
                      }`}
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>Ver por dentro</span>
                    </button>
                  </div>

                  {/* Vista alternable: Portada o Hoja abierta interior */}
                  <div className="mb-6 rounded-xl bg-white border border-slate-200/80 p-4 flex items-center justify-center min-h-[250px]">
                    {currentView === 'cover' ? (
                      !hasFailed ? (
                        <img
                          src={item.mockupSrc}
                          alt={item.mockupAlt}
                          referrerPolicy="no-referrer"
                          decoding="async"
                          onError={() => handleImageError(item.num)}
                          className="h-56 w-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)]"
                        />
                      ) : (
                        <div className="w-44 h-56 rounded-xl bg-[#0F172A] text-white p-5 flex flex-col justify-between border border-slate-800">
                          <span className="font-mono text-sm text-[#38BDF8] font-bold">
                            {item.num}
                          </span>
                          <div className="space-y-2">
                            <BookOpen className="w-6 h-6 text-[#38BDF8]" />
                            <div className="text-base font-bold leading-snug">{item.title}</div>
                          </div>
                          <span className="font-mono text-sm text-slate-400">
                            Sinergia Digital
                          </span>
                        </div>
                      )
                    ) : (
                      /* Hoja abierta por dentro */
                      <div className="w-full h-full rounded-lg bg-[#0F172A] text-white p-4 border border-slate-800 flex flex-col justify-between space-y-3">
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                          <span className="text-sm font-bold text-[#38BDF8]">
                            {item.insideTitle}
                          </span>
                          <span className="font-mono text-sm text-slate-400 shrink-0">
                            {item.insideMeta}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5">
                          {item.insideColumns.map((col, cIdx) => (
                            <div
                              key={cIdx}
                              className="rounded-lg bg-slate-900/90 border border-slate-800 p-3"
                            >
                              <div className="text-sm font-bold text-white mb-1.5">
                                {col.heading}
                              </div>
                              <ul className="space-y-1.5 text-sm text-slate-300">
                                {col.rows.map((r, rIdx) => (
                                  <li key={rIdx} className="flex items-start gap-2 leading-snug">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 mt-1.5" />
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <div className="text-sm text-slate-300 pt-2 border-t border-slate-800 leading-snug">
                          {item.insideFooter}
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-base text-[#334155] leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <ul className="space-y-3 text-base text-[#334155]">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-1.5" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bonus 01 Incluido Contrast Card */}
        <div className="rounded-2xl bg-[#0F172A] text-white border border-slate-800 p-6 sm:p-7 mb-6">
          <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-8">
            <div className="shrink-0 flex items-center justify-center">
              {!failedImages['bonus'] ? (
                <img
                  src="/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp"
                  alt="Mockup 3D del Bonus 01: Guiones de cierre por WhatsApp e Instagram de Sinergia Digital"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => handleImageError('bonus')}
                  className="h-44 sm:h-48 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]"
                />
              ) : (
                <div className="w-32 h-44 rounded-xl bg-slate-900 border border-slate-700 p-4 flex flex-col justify-between">
                  <span className="font-mono text-xs text-[#38BDF8] font-bold">Bonus 01</span>
                  <div className="text-sm font-bold leading-snug">Guiones WhatsApp e IG</div>
                  <span className="font-mono text-xs text-slate-400">PDF</span>
                </div>
              )}
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-sm mb-2">
                  <span className="font-bold text-[#38BDF8]">Bonus 01 incluido sin cargo</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-300">PDF operativo</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Guiones de cierre por WhatsApp e Instagram
                </h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  De nada sirve bajar el CPA (lo que te cuesta cada venta) si después el chat se enfría. Trae plantillas de 3 pasos para responder con agilidad, contestar el «¿Precio?» sin quemar la venta y dar seguimiento a 24 y 48 horas sin hacer spam.
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right text-sm text-slate-300 space-y-1.5 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-6">
                <div className="text-white font-bold">Incluido en el acceso</div>
                <div>Calificación rápida</div>
                <div>Respuesta al «¿Precio?»</div>
                <div>Seguimiento 24/48 hs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bonus 02 Incluido: Calculadora Margen Real */}
        <div className="rounded-2xl bg-[#0B1324] text-white border border-slate-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-3 text-sm mb-2">
                  <span className="font-bold text-[#38BDF8]">Bonus 02 incluido sin cargo</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-300">Herramienta web</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Calculadora Margen Real
                </h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Controla tus márgenes con un semáforo real de decisión. Calcula tu margen real por pedido, tu CPA máximo, tu CPA objetivo y tu ROAS de equilibrio para saber exactamente cuándo escalar, optimizar o apagar tus anuncios.
                </p>
              </div>

              {/* Muestra visual de la Calculadora Margen Real */}
              <div className="rounded-xl bg-[#0F172A] border border-slate-800 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">
                    Tus límites reales de rentabilidad
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Verde · Estructura viable</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-800 border-b border-slate-800">
                  <div className="p-4 bg-[#0F172A]">
                    <div className="text-sm text-slate-300 mb-1.5">
                      Tu margen antes de anuncios
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-2xl font-extrabold text-white">
                        $27.40
                      </span>
                      <span className="font-mono text-sm font-bold text-[#38BDF8]">
                        91.3%
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-snug">
                      Lo que te sobra de cada pedido tras producto y envío.
                    </p>
                  </div>

                  <div className="p-4 bg-[#0F172A]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm text-slate-300">
                        CPA máximo (tope sin pérdida)
                      </span>
                      <span className="font-mono text-xs font-bold text-amber-400 shrink-0">
                        Ámbar · Límite
                      </span>
                    </div>
                    <div className="font-mono text-2xl font-extrabold text-amber-400 mb-1">
                      $27.40
                    </div>
                    <p className="text-sm text-slate-400 leading-snug">
                      Arriba de este CPA entras en rojo: apaga el anuncio para no quemar dinero.
                    </p>
                  </div>

                  <div className="p-4 bg-[#0F172A]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-sm text-slate-300">
                        CPA objetivo (para escalar)
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-400 shrink-0">
                        Verde · Escalar
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-2xl font-extrabold text-emerald-400">
                        $15.40
                      </span>
                      <span className="font-mono text-sm font-bold text-emerald-400/90">
                        +$12.00 limpios
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-snug">
                      Costo por compra ideal para quedarte con tu ganancia limpia.
                    </p>
                  </div>

                  <div className="p-4 bg-[#0F172A]">
                    <div className="text-sm text-slate-300 mb-1.5">
                      ROAS de equilibrio / objetivo
                    </div>
                    <div className="flex items-baseline gap-1.5 mb-1 font-mono">
                      <span className="text-2xl font-extrabold text-[#38BDF8]">
                        1.09x
                      </span>
                      <span className="text-slate-500 text-lg">/</span>
                      <span className="text-lg font-bold text-emerald-400">
                        1.95x obj.
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-snug">
                      Debajo de 1.09x es semáforo rojo aunque factures.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#09101E]">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-300 font-medium">
                      Reparto de cada <span className="font-mono font-bold text-white">$30.00</span> vendido
                    </span>
                    <span className="text-[#38BDF8] font-medium">Ejemplo real de la app</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-800 mb-2.5">
                    <div className="bg-slate-400 w-[3.3%]" title="Producto 3.3%" />
                    <div className="bg-amber-400 w-[5.3%]" title="Envío y comisiones 5.3%" />
                    <div className="bg-[#06B6D4] w-[51.4%]" title="Meta Ads (CPA Obj.) 51.3%" />
                    <div className="bg-emerald-400 w-[40%]" title="Ganancia limpia 40.0%" />
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-xs bg-slate-400" />
                      Producto: 3.3%
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-xs bg-amber-400" />
                      Envío/comis.: 5.3%
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-xs bg-[#06B6D4]" />
                      Meta Ads: 51.3%
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-xs bg-emerald-400" />
                      Ganancia limpia: 40.0%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              {!failedImages['bonus2'] ? (
                <img
                  src="/assets/aistudio/mockup_calculadora_blanca_afd39669.webp"
                  alt="Mockup 3D de la Calculadora Margen Real de Sinergia Digital"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => handleImageError('bonus2')}
                  className="w-full max-w-[360px] lg:max-w-full h-auto object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.55)]"
                />
              ) : (
                <div className="w-64 h-80 rounded-2xl bg-[#0F172A] border border-slate-700 p-6 flex flex-col justify-between">
                  <span className="font-mono text-sm text-[#38BDF8] font-bold">Bonus 02</span>
                  <div className="space-y-2">
                    <Calculator className="w-8 h-8 text-[#38BDF8]" />
                    <div className="text-base font-bold leading-snug">
                      Calculadora Margen Real
                    </div>
                  </div>
                  <span className="text-sm text-slate-400">
                    Sinergia Digital · Acceso web
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
