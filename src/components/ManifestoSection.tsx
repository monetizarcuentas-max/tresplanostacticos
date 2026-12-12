import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ManifestoSectionProps {
  onOpenCheckout: () => void;
}

export const ManifestoSection: React.FC<ManifestoSectionProps> = ({ onOpenCheckout }) => {
  const diagnosticRules = [
    {
      index: '01',
      metric: 'CPA',
      title: 'Sin leer el costo por resultado pautás a ciegas',
      effect: 'Si no sabés leer el CPA, no sabés cuánto te está costando una venta o un chat.',
    },
    {
      index: '02',
      metric: 'CTR',
      title: 'El primer filtro ocurre en los primeros 2 segundos',
      effect: 'Si el CTR es bajo, el anuncio no detiene el scroll o el gancho no conecta.',
    },
    {
      index: '03',
      metric: 'Frecuencia · Entrega',
      title: 'Editar sin contexto rompe lo que ya vendía',
      effect:
        'Si sube la Frecuencia y caen los resultados —o tocás ajustes sin mirar Entrega, Última edición importante y Comparar—, arriesgás lo que funciona.',
    },
  ];

  return (
    <section id="criterio" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Columna Izquierda: Manifiesto y contraste directo */}
          <div className="lg:col-span-5">
            <div className="text-xs font-mono font-semibold text-[#1E40AF] mb-3">
              Por qué importa el criterio antes del botón
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-5">
              No alcanza con mover botones ni mirar un número suelto.
            </h2>

            <p className="text-base text-[#334155] leading-relaxed mb-8">
              Entrar al Administrador sin un plano claro te hace apagar campañas ganadoras por un mal día o dejar prendidas las que queman margen. Hace falta entender qué dice cada métrica, comparar períodos iguales, respetar los tiempos de aprendizaje y actuar según el caso.
            </p>

            {/* Contraste ultra compacto: Curso eterno vs 3 Planos PDF */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono font-semibold text-slate-500 mb-1">
                    Cursos largos en video
                  </div>
                  <p className="text-sm text-[#334155]">
                    Horas de teoría grabada, segmentación por intereses viejos y cero guía en vivo frente al tablero.
                  </p>
                </div>
              </div>

              <div>
                <div className="text-xs font-mono font-bold text-[#1E40AF] mb-1">
                  El Atajo de Meta Ads · 3 Planos Tácticos PDF
                </div>
                <p className="text-sm font-medium text-[#0F172A]">
                  Diagramas visuales directos para abrir al lado de tu cuenta, montar en 45 minutos y decidir con criterio en Web y Mensajes.
                </p>
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenCheckout}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4 cursor-pointer"
              >
                <span>Ver los 3 Planos Tácticos PDF · $27 USD</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Columna Derecha: Reglas de causa-efecto directa */}
          <div className="lg:col-span-7 space-y-4">
            {diagnosticRules.map((rule, idx) => {
              const isDark = idx === 2;
              return (
                <div
                  key={rule.index}
                  className={`rounded-2xl p-6 sm:p-7 border transition-colors ${
                    isDark
                      ? 'bg-[#0F172A] text-white border-slate-800'
                      : 'bg-[#F8FAFC] text-[#0F172A] border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isDark ? 'text-[#38BDF8]' : 'text-[#1E40AF]'
                      }`}
                    >
                      {rule.index} · {rule.metric}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Causa y efecto
                    </span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-bold mb-2 leading-snug ${
                      isDark ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {rule.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#334155]'
                    }`}
                  >
                    {rule.effect}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
