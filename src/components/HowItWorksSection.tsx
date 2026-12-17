import React from 'react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Abres el plano al lado de tu cuenta',
      description:
        'Eliges si vas a vender por Sitio Web o por Mensajes y sigues el diagrama exacto para armar tu campaña en ABO (presupuesto por conjunto de anuncios) y CBO (presupuesto a nivel de campaña) en 45 minutos.',
    },
    {
      num: '02',
      title: 'Miras el color y tus números',
      description:
        'Ordenas solo los KPIs (indicadores clave de rendimiento) que importan y revisas tu margen real en la mini app para saber qué está en Verde, Ámbar o Rojo.',
    },
    {
      num: '03',
      title: 'Decides sin improvisar',
      description:
        'Sabes en frío si tienes que apagar un conjunto que quema dinero, ajustar el gancho creativo o subir el presupuesto sin romper la campaña que vende.',
    },
  ];

  return (
    <section id="como-funciona" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Cómo funciona
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance">
            Tres pasos simples frente a tu pantalla
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const isDark = idx === 2;
            return (
              <div
                key={step.num}
                className={`rounded-2xl p-6 sm:p-7 border ${
                  isDark
                    ? 'bg-[#0F172A] text-white border-slate-800'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-slate-200'
                }`}
              >
                <div
                  className={`font-mono text-2xl font-bold mb-4 ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#1E40AF]'
                  }`}
                >
                  {step.num}
                </div>
                <h3
                  className={`text-xl font-bold mb-2.5 leading-snug ${
                    isDark ? 'text-white' : 'text-[#0F172A]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#334155]'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
