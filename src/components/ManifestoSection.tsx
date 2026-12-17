import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export const ManifestoSection: React.FC = () => {
  return (
    <section id="el-problema" className="py-12 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Dolor real + solución en líneas breves */}
          <div className="lg:col-span-7">
            <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
              El problema real
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-5">
              Apagar una campaña por un mal día te sale más caro que no pautar.
            </h2>

            <ul className="space-y-3 text-base text-[#334155] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  Un día flojo entras en pánico, editas todo y reinicias el aprendizaje cuando estaba por vender.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  O dejas corriendo anuncios que queman margen porque no sabes qué métrica mirar primero.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Sigues un plano visual al lado de tu cuenta para armar en 45 minutos y decidir en 2 minutos qué apagar o escalar.
                </span>
              </li>
            </ul>
          </div>

          {/* Contraste breve: Curso largo vs El Atajo */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
              <div className="pb-4 border-b border-slate-200">
                <div className="text-sm font-semibold text-slate-500 mb-1">
                  Cursos largos en video
                </div>
                <p className="text-base text-[#334155] leading-relaxed">
                  Horas de teoría grabada para seguir dudando frente a tu pantalla cuando cae la venta.
                </p>
              </div>

              <div>
                <div className="text-sm font-bold text-[#1E40AF] mb-1">
                  El Atajo de Meta Ads (planos PDF)
                </div>
                <p className="text-base font-medium text-[#0F172A] leading-relaxed">
                  Abres el plano, copias la estructura exacta y decides mirando tres colores reales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
