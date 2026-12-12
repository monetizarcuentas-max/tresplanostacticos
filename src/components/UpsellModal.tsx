import React, { useState } from 'react';
import { X, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAcceptUpsell: () => void;
  onSkipUpsell: () => void;
}

export const UpsellModal: React.FC<UpsellModalProps> = ({
  isOpen,
  onClose,
  onAcceptUpsell,
  onSkipUpsell,
}) => {
  const [imgError, setImgError] = useState(false);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border-2 border-[#1E40AF] shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close / Skip button */}
        <button
          onClick={onSkipUpsell}
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-[#0F172A] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Cerrar y continuar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Kicker */}
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1E40AF] uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
          <span>Oportunidad Exclusiva de Lanzamiento</span>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-2 leading-tight">
          ¡ESPERÁ! Agregá el Pack de 50 Hooks Probados + Prompts Maestros de IA por solo $6 USD extra
        </h3>

        <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-5">
          Nunca más te quedes frente a la pantalla en blanco. Copiás nuestros Prompts Maestros en ChatGPT o Gemini, elegís entre 50 ganchos probados y generás los 12 anuncios completos de tus 4 ángulos y 4 niveles en menos de 10 minutos.
        </p>

        {/* Feature Highlights Card with integrated mockup */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#1E40AF]/20 mb-5 flex flex-col sm:flex-row items-center gap-4">
          {!imgError && (
            <img
              src="/assets/aistudio/upsell_hooks_prompts_a8ebaadb.webp"
              alt="Mockup 3D del Pack Acelerador IA: 50 Hooks Probados + Prompts Maestros de IA"
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-40 sm:h-44 w-auto object-contain shrink-0 drop-shadow-[0_14px_20px_rgba(15,23,42,0.18)]"
            />
          )}

          <div className="flex-1 space-y-3">
            <div>
              <div className="text-sm font-bold text-[#0F172A] leading-snug">
                Pack Acelerador IA: 50 Hooks Probados + Prompts Maestros de IA (PDF)
              </div>
              <div className="text-xs text-[#334155] leading-relaxed mt-1">
                Conectalo directo con tu <strong>Plano 02 (Matriz de Ángulos)</strong> para Productos Físicos o Servicios.
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200/80 space-y-1.5 text-xs text-[#0F172A]">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                <span><strong>50 Hooks Probados</strong> listos para frenar el scroll</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                <span><strong>Prompts Maestros</strong> para ChatGPT o Gemini</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                <span><strong>12 anuncios completos</strong> en menos de 10 min</span>
              </div>
            </div>
          </div>
        </div>

        {/* Price Contrast Badge */}
        <div className="p-3.5 rounded-xl bg-[#F1F5F9] border border-slate-200 flex items-center justify-between mb-6">
          <div className="text-xs">
            <span className="text-slate-500 line-through mr-2">Valor habitual: $29 USD</span>
            <span className="text-[#0F172A] font-bold">Total con este pack: $33 USD</span>
          </div>
          <span className="text-base font-black font-mono text-[#1E40AF]">
            +$6 USD
          </span>
        </div>

        {/* Dual Actions */}
        <div className="space-y-3">
          {/* Include Button */}
          <button
            type="button"
            onClick={onAcceptUpsell}
            className="w-full py-4 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] shadow-lg shadow-[#1E40AF]/20 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
          >
            <span>SÍ, AGREGAR LOS 50 HOOKS + PROMPTS IA (+$6 USD)</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          {/* Skip Button */}
          <button
            type="button"
            onClick={onSkipUpsell}
            className="w-full py-3 px-4 text-xs font-semibold text-slate-500 hover:text-[#0F172A] transition-colors cursor-pointer text-center"
          >
            No gracias, continuar solo con los 3 Planos PDF + 2 Bonus ($27 USD)
          </button>
        </div>

        {/* Reassurance */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
          <span>Acceso inmediato garantizado en PDF junto a tus 3 Planos Tácticos + 2 Bonus</span>
        </div>
      </div>
    </div>
  );
};
