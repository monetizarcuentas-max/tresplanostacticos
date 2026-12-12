import React, { useState } from 'react';
import { Check, BookOpen, CheckCircle2, Calculator } from 'lucide-react';

interface BlueprintItem {
  num: string;
  format: string;
  title: string;
  summary: string;
  mockupSrc: string;
  mockupAlt: string;
  bullets: string[];
}

export const BlueprintsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const blueprints: BlueprintItem[] = [
    {
      num: 'Plano 01',
      format: 'PDF Táctico',
      title: 'Arquitectura ABO y CBO para Web y Mensajes',
      summary:
        'El diagrama paso a paso para lanzar las 2 campañas más rentables sin desperdiciar presupuesto en estructuras complejas.',
      mockupSrc: '/assets/aistudio/mockup_plano_1_372c48c8.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 01: Arquitectura Exacta ABO y CBO de Sinergia Digital',
      bullets: [
        'Montaje exacto para Ventas al Sitio Web (CAPI) y Mensajes (WhatsApp / Instagram Direct)',
        'Reglas de testeo en ABO durante 96 horas con control de Entrega (Activa, Aprendizaje, Aprendizaje limitado)',
        'Paso a CBO y escalado gradual conservando Post ID y respetando Última edición importante',
      ],
    },
    {
      num: 'Plano 02',
      format: 'PDF Táctico',
      title: 'Matriz de ángulos, 4 niveles y planilla de 12 anuncios',
      summary:
        'Dejá de subir anuncios aislados: ordená tus creativos por intención real de compra para productos físicos o servicios.',
      mockupSrc: '/assets/aistudio/mockup_plano_2_70d8de03.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 02: Ángulos, Niveles y Creativos que Venden de Sinergia Digital',
      bullets: [
        'Ángulos psicológicos (Dolor, Deseo, Objeción, Diferencial) cruzados con 4 niveles de consciencia',
        'Distribución por formatos (Reels, imágenes estáticas y carruseles) para frenar el scroll y subir el CTR',
        'Planilla de 12 anuncios con ejemplos concretos listos para adaptar a tu negocio hoy',
      ],
    },
    {
      num: 'Plano 03',
      format: 'PDF Táctico',
      title: 'Tableros de KPIs, semáforos y diccionario de términos',
      summary:
        'Leé tu cuenta en 2 minutos sabiendo exactamente qué significa cada número y qué botón tocar según el caso.',
      mockupSrc: '/assets/aistudio/mockup_plano_3_dab7ee0a.webp',
      mockupAlt: 'Mockup 3D de la Guía Táctica 03: Tableros de KPIs y Semáforos de Decisión de Sinergia Digital',
      bullets: [
        'Guía de Personalizar columnas, Comparar períodos iguales y Ver gráficos antes de decidir',
        'Semáforos de decisión para Web y Mensajes: qué hacer ante cambios de CPA, CTR, Frecuencia y ROAS',
        'Diccionario de términos de la interfaz en español y siglas (CTR, ROAS, CPA, ABO, CBO, Post ID, CAPI)',
      ],
    },
  ];

  const handleImageError = (num: string) => {
    setFailedImages((prev) => ({ ...prev, [num]: true }));
  };

  return (
    <section id="planos" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-semibold text-[#1E40AF] mb-3">
            Desglose del sistema
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-4">
            3 Planos Tácticos PDF + 2 Bonus Incluidos
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Sin clases grabadas ni relleno. Abrís el plano correspondiente al lado de tu Administrador de Anuncios y ejecutás.
          </p>
        </div>

        {/* 3 Blueprint Cards with 3D Mockups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {blueprints.map((item) => {
            const hasFailed = failedImages[item.num];
            return (
              <div
                key={item.num}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
                    <span className="font-mono text-sm font-bold text-[#1E40AF]">
                      {item.num}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {item.format}
                    </span>
                  </div>

                  {/* Mockup Visual Container */}
                  <div className="mb-6 rounded-xl bg-white border border-slate-200/80 py-5 px-4 flex items-center justify-center min-h-[240px]">
                    {!hasFailed ? (
                      <img
                        src={item.mockupSrc}
                        alt={item.mockupAlt}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        onError={() => handleImageError(item.num)}
                        className="h-56 sm:h-64 w-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)] transition-transform duration-300 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-44 h-56 rounded-xl bg-[#0F172A] text-white p-5 flex flex-col justify-between border border-slate-800">
                        <span className="font-mono text-xs text-[#38BDF8] font-bold">
                          {item.num}
                        </span>
                        <div className="space-y-2">
                          <BookOpen className="w-6 h-6 text-[#38BDF8]" />
                          <div className="text-sm font-bold leading-snug">{item.title}</div>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">
                          Sinergia Digital · PDF
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#334155] leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  <ul className="space-y-3 text-sm text-[#0F172A]">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-1" />
                        <span className="leading-snug text-[#334155]">{bullet}</span>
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
            {/* Mockup integrado directamente sin caja extra */}
            <div className="shrink-0 flex items-center justify-center">
              {!failedImages['bonus'] ? (
                <img
                  src="/assets/aistudio/bonus_giones_de_cierre_blanco_9542916a.webp"
                  alt="Mockup 3D del Bonus 01: Guiones de Cierre por WhatsApp e Instagram de Sinergia Digital"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => handleImageError('bonus')}
                  className="h-44 sm:h-48 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]"
                />
              ) : (
                <div className="w-32 h-44 rounded-xl bg-slate-900 border border-slate-700 p-4 flex flex-col justify-between">
                  <span className="font-mono text-[10px] text-[#38BDF8] font-bold">Bonus 01</span>
                  <div className="text-xs font-bold leading-snug">Guiones WhatsApp &amp; IG</div>
                  <span className="font-mono text-[10px] text-slate-400">PDF</span>
                </div>
              )}
            </div>

            {/* Contenido integrado junto al mockup */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 font-mono text-xs mb-2">
                  <span className="font-bold text-[#38BDF8]">Bonus 01 incluido sin cargo</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-400">PDF Operativo</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Guiones de cierre por WhatsApp e Instagram
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  De nada sirve bajar el CPA si después el chat se enfría. Incluye plantillas de 3 pasos para responder con agilidad y consentimiento, resolver el «¿Precio?» sin quemar la venta y dar seguimiento a 24/48 hs sin hacer spam.
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right font-mono text-xs text-slate-300 space-y-1.5 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-6">
                <div className="text-white font-bold">Incluido en el acceso de $27 USD</div>
                <div>Calificación rápida</div>
                <div>Respuesta al «¿Precio?»</div>
                <div>Seguimiento 24/48 hs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bonus 02 Incluido: Mini App Semáforo de Márgenes (Mockup al costado + Mini tarjetas de muestra) */}
        <div className="rounded-2xl bg-[#0B1324] text-white border border-slate-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Columna Izquierda: Copy + Mini Tarjetas de Muestra */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs mb-2">
                  <span className="font-bold text-[#38BDF8]">Bonus 02 incluido sin cargo</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-400">Mini App Web</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Controla tus márgenes con un semáforo real de decisión.
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Calcula tu margen real por pedido, tu CPA máximo, tu CPA objetivo y tu ROAS de equilibrio para saber exactamente cuándo escalar, optimizar o apagar tus anuncios.
                </p>
              </div>

              {/* Muestra Visual de la Mini App ("Tus Límites Reales de Rentabilidad") */}
              <div className="rounded-xl bg-[#0F172A] border border-slate-800 overflow-hidden">
                {/* Barra superior de la muestra */}
                <div className="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    Tus Límites Reales de Rentabilidad
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>VERDE · ESTRUCTURA VIABLE</span>
                  </span>
                </div>

                {/* Grilla 2x2 de Mini Tarjetas de Muestra */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-800 border-b border-slate-800">
                  {/* Muestra 1 */}
                  <div className="p-4 bg-[#0F172A]">
                    <div className="text-xs text-slate-400 mb-1.5">
                      Tu margen antes de anuncios
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-2xl font-extrabold text-white">
                        $27.40
                      </span>
                      <span className="font-mono text-xs font-bold text-[#38BDF8]">
                        91.3%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Lo que te sobra de cada pedido tras producto y envío.
                    </p>
                  </div>

                  {/* Muestra 2 */}
                  <div className="p-4 bg-[#0F172A]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs text-slate-400">
                        CPA Máximo (Tope sin pérdida)
                      </span>
                      <span className="font-mono text-[10px] font-bold text-amber-400 shrink-0">
                        ÁMBAR · LÍMITE
                      </span>
                    </div>
                    <div className="font-mono text-2xl font-extrabold text-amber-400 mb-1">
                      $27.40
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Arriba de este CPA entras en rojo: apaga el anuncio para no quemar caja.
                    </p>
                  </div>

                  {/* Muestra 3 */}
                  <div className="p-4 bg-[#0F172A]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs text-slate-400">
                        CPA Objetivo (Para escalar)
                      </span>
                      <span className="font-mono text-[10px] font-bold text-emerald-400 shrink-0">
                        VERDE · ESCALAR
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-mono text-2xl font-extrabold text-emerald-400">
                        $15.40
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-400/90">
                        +$12.00 limpios
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Costo por compra ideal para quedarte con tu ganancia limpia.
                    </p>
                  </div>

                  {/* Muestra 4 */}
                  <div className="p-4 bg-[#0F172A]">
                    <div className="text-xs text-slate-400 mb-1.5">
                      ROAS de Equilibrio / Objetivo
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
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Debajo de 1.09x es semáforo rojo aunque factures.
                    </p>
                  </div>
                </div>

                {/* Barra de Reparto de Muestra */}
                <div className="p-4 bg-[#09101E]">
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="text-slate-300 font-medium">
                      Reparto de cada <span className="font-mono font-bold text-white">$30.00</span> vendido
                    </span>
                    <span className="font-mono text-[#38BDF8]">Ejemplo real de la app</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-800 mb-2.5">
                    <div className="bg-slate-400 w-[3.3%]" title="Producto 3.3%" />
                    <div className="bg-amber-400 w-[5.3%]" title="Envío y comisiones 5.3%" />
                    <div className="bg-[#06B6D4] w-[51.4%]" title="Meta Ads (CPA Obj.) 51.3%" />
                    <div className="bg-emerald-400 w-[40%]" title="Ganancia limpia 40.0%" />
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-slate-300">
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

            {/* Columna Derecha: Mockup de la Calculadora/Tablet al costado */}
            <div className="lg:col-span-5 flex items-center justify-center">
              {!failedImages['bonus2'] ? (
                <img
                  src="/assets/aistudio/mockup_calculadora_blanca_afd39669.webp"
                  alt="Mockup 3D de la Mini App Calculadora de Márgenes y Semáforo Real de Decisión de Sinergia Digital"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => handleImageError('bonus2')}
                  className="w-full max-w-[360px] lg:max-w-full h-auto object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.55)]"
                />
              ) : (
                <div className="w-64 h-80 rounded-2xl bg-[#0F172A] border border-slate-700 p-6 flex flex-col justify-between">
                  <span className="font-mono text-xs text-[#38BDF8] font-bold">Bonus 02</span>
                  <div className="space-y-2">
                    <Calculator className="w-8 h-8 text-[#38BDF8]" />
                    <div className="text-base font-bold leading-snug">
                      Mini App Semáforo de Márgenes
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    Sinergia Digital · Acceso Web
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
