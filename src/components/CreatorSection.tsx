import React, { useState } from 'react';
import { User } from 'lucide-react';

export const CreatorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-label="Quién lo hizo" className="py-12 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          {/* Foto de la creadora */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
            {!imgError ? (
              <img
                src="/assets/aistudio/ana_creadora.webp"
                alt="Ana, fundadora de Sinergia Digital"
                referrerPolicy="no-referrer"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <User className="w-10 h-10" />
              </div>
            )}
          </div>

          {/* Nombre y dos líneas sobre el trabajo detrás de la revisión 1 a 1 */}
          <div className="text-center sm:text-left">
            <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-1">
              Quién armó estos planos
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-2">
              Ana · Sinergia Digital
            </h2>
            <p className="text-base text-[#334155] leading-relaxed">
              Cada semana reviso cuentas reales de tiendas online y negocios que venden por mensajes en nuestra auditoría 1 a 1: casi siempre el problema no es la herramienta, sino no saber qué mirar antes de tocar. Estos tres planos resumen exactamente lo que corrijo en cada llamada para que, conociendo solo lo básico del Administrador de Anuncios, operes sin pagar una agencia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
