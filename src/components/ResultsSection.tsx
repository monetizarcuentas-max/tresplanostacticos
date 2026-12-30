import React, { useState } from 'react';
import { TrendingUp, ShoppingBag, MessageCircle, RotateCw } from 'lucide-react';

export const ResultsSection: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const handleToggle = (idx: number) => {
    setFlippedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle(idx);
    }
  };

  return (
    <section id="resultados" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Evidencia en cuentas reales
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Lo que pasa con dinero real cuando ordenas tus campañas
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Aquí ves cuánto se invirtió, cuántos mensajes o compras entraron y cuánto facturó cada campaña. El ROAS (retorno sobre la inversión publicitaria) surge directo de esos números.{' '}
            <strong className="font-bold text-[#1E40AF]">Toca aquí para ver los números</strong> completos de cada tarjeta.
          </p>
        </div>

        {/* Tarjetas que se dan vuelta: caso principal, mates de junio, mates de 2 semanas y motos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* TARJETA 0: Mates, caso principal (19 nov al 18 dic 2026) */}
          <div
            className="[perspective:1200px] cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-pressed={!!flippedCards[3]}
            aria-label="Tarjeta Mates y termos, 23 compras en 30 días. Toca para ver los números."
            onClick={() => handleToggle(3)}
            onKeyDown={(e) => handleKeyDown(e, 3)}
          >
            <div className={`grid preserve-3d transition-transform duration-500 ease-out h-full ${flippedCards[3] ? 'rotate-y-180' : ''}`}>
              <div className="col-start-1 row-start-1 backface-hidden p-6 sm:p-7 rounded-2xl bg-[#0F172A] text-white border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-sm font-semibold text-emerald-400">Sitio Web · Mates y termos</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight mb-1">23 compras</div>
                  <div className="text-sm font-mono font-bold text-emerald-400 mb-3">Invertido: US$ 82 · 8,44x ROAS</div>
                  <p className="text-base text-slate-300 leading-relaxed mb-5">
                    En 30 días, del 19 de noviembre al 18 de diciembre de 2026, entraron <strong className="text-white">23 compras</strong> en la web y <strong className="text-white">51 conversaciones</strong> por mensaje. Resultado de un negocio, no garantiza el tuyo.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2 text-sm font-semibold text-emerald-400">
                  <RotateCw className="w-4 h-4 shrink-0" />
                  <span>Toca aquí para ver los números</span>
                </div>
              </div>
              <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 p-6 sm:p-7 rounded-2xl bg-[#0B1324] text-white border border-emerald-400/50 flex flex-col justify-between">
                <div className="divide-y divide-slate-800/90 text-base">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Fechas</span>
                      <span className="font-mono font-bold text-white">19 nov al 18 dic 2026</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Compras en la web</span>
                      <span className="font-mono font-bold text-white">23</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Conversaciones</span>
                      <span className="font-mono font-bold text-white">51</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">CTR (todos)</span>
                      <span className="font-mono font-bold text-white">4,21%</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Inversión</span>
                      <span className="font-mono font-bold text-white">US$ 82</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">ROAS de compras</span>
                      <span className="font-mono font-bold text-white">8,44</span>
                    </div>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between gap-2 text-sm text-slate-300">
                  <span>Importes convertidos a $1.700 por dólar</span>
                  <span className="font-semibold text-emerald-400">Toca para volver</span>
                </div>
              </div>
            </div>
          </div>

          {/* TARJETA 1: Rubro Mates, termos y accesorios (junio 2026) */}
          <div
            className="[perspective:1200px] cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-pressed={!!flippedCards[0]}
            aria-label="Tarjeta Mates, termos y accesorios US$ 607 en compras. Toca para ver los números."
            onClick={() => handleToggle(0)}
            onKeyDown={(e) => handleKeyDown(e, 0)}
          >
            <div
              className={`grid preserve-3d transition-transform duration-500 ease-out h-full ${
                flippedCards[0] ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRENTE 1 */}
              <div className="col-start-1 row-start-1 backface-hidden p-6 sm:p-7 rounded-2xl bg-[#0F172A] text-white border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-sm font-semibold text-[#F472B6]">
                      Sitio Web · Mates, termos y accesorios
                    </span>
                    <TrendingUp className="w-4 h-4 text-[#F472B6] shrink-0" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight mb-1">
                    US$ 607
                  </div>
                  <div className="text-sm font-mono font-bold text-[#F472B6] mb-3">
                    Invertido: US$ 47 · 12,92x ROAS
                  </div>

                  <p className="text-base text-slate-300 leading-relaxed mb-5">
                    En junio de 2026, por el Día del Padre, entraron <strong className="text-white">14 compras</strong> en la tienda online y <strong className="text-white">61 conversaciones</strong> por mensaje.
                  </p>

                  {/* Gráfico de Barras Comparativo Real */}
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 mb-4">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                      <span>Inversión vs. Ventas</span>
                      <span className="text-[#FBBF24] font-bold">12,92x ROAS</span>
                    </div>

                    <div className="space-y-3 py-1">
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                          <span className="text-slate-300">Inversión en pauta</span>
                          <span className="font-bold text-[#38BDF8]">US$ 47</span>
                        </div>
                        <div className="h-5 w-full rounded-lg bg-slate-800 overflow-hidden p-0.5">
                          <div className="h-full w-[12%] min-w-[26px] rounded-md bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                          <span className="text-white font-semibold">14 compras en la web</span>
                          <span className="font-black text-[#FBBF24]">US$ 607</span>
                        </div>
                        <div className="h-7 w-full rounded-lg bg-slate-800 overflow-hidden p-0.5">
                          <div className="h-full w-full rounded-md bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F59E0B] flex items-center justify-end pr-2.5">
                            <span className="text-[11px] font-mono font-extrabold text-white">
                              12,92x
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 text-sm text-slate-300">
                  <span>Plano 01 + Plano 03</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#F472B6]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca aquí para ver los números</span>
                  </span>
                </div>
              </div>

              {/* DORSO 1 */}
              <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 p-6 sm:p-7 rounded-2xl bg-[#0B1324] text-white border border-[#F472B6]/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                    <span className="text-sm font-bold text-[#F472B6]">
                      Sitio web · Mates y termos
                    </span>
                    <span className="text-sm font-mono font-bold text-white">
                      12,92x ROAS
                    </span>
                  </div>

                  <div className="divide-y divide-slate-800/90 text-base">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Estado y duración</span>
                      <span className="font-mono text-sm font-semibold text-white">Junio 2026</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Mensajes recibidos</span>
                      <span className="font-mono font-bold text-white">61</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Compras en la web</span>
                      <span className="font-mono font-bold text-[#F472B6]">14</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Inversión</span>
                      <span className="font-mono font-bold text-white">US$ 47</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Valor de las compras</span>
                      <span className="font-mono font-extrabold text-[#FBBF24]">US$ 607</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-300">
                  <span>Campaña al sitio web</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#F472B6]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca para volver</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* TARJETA 2: Rubro Mates, termos y accesorios (2 semanas) */}
          <div
            className="[perspective:1200px] cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-pressed={!!flippedCards[1]}
            aria-label="Tarjeta Ventas Sitio Web Mates y termos US$ 296 en ventas. Toca para ver los números."
            onClick={() => handleToggle(1)}
            onKeyDown={(e) => handleKeyDown(e, 1)}
          >
            <div
              className={`grid preserve-3d transition-transform duration-500 ease-out h-full ${
                flippedCards[1] ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRENTE 2 */}
              <div className="col-start-1 row-start-1 backface-hidden p-6 sm:p-7 rounded-2xl bg-[#0F172A] text-white border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-sm font-semibold text-[#FBBF24]">
                      Ventas Sitio Web · Mates y termos
                    </span>
                    <ShoppingBag className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight mb-1">
                    US$ 296
                  </div>
                  <div className="text-sm font-mono font-bold text-[#FBBF24] mb-3">
                    Invertido: US$ 59 · 5,00x ROAS
                  </div>

                  <p className="text-base text-slate-300 leading-relaxed mb-5">
                    En 2 semanas se cerraron <strong className="text-white">7 compras web</strong> más <strong className="text-white">35 mensajes</strong> de interesados directos sin tocar los anuncios antes de tiempo.
                  </p>

                  {/* Gráfico SVG Semicircular */}
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 mb-4">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                      <span>Eficiencia Web</span>
                      <span className="text-[#FBBF24] font-bold">5,00x ROAS</span>
                    </div>

                    <svg viewBox="0 0 260 122" className="w-full h-32 overflow-visible" role="img" aria-label="Medidor gráfico de rendimiento web con 5,00x ROAS">
                      <defs>
                        <linearGradient id="amberGaugeGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#F43F5E" />
                          <stop offset="50%" stopColor="#F97316" />
                          <stop offset="100%" stopColor="#FACC15" />
                        </linearGradient>
                      </defs>

                      <path
                        d="M 40 96 A 90 90 0 0 1 220 96"
                        fill="none"
                        stroke="#1E293B"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />

                      <path
                        d="M 40 96 A 90 90 0 0 1 178 24"
                        fill="none"
                        stroke="url(#amberGaugeGrad)"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />

                      <circle cx="178" cy="24" r="6" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />

                      <text x="130" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="monospace">
                        5,00x
                      </text>
                      <text x="130" y="98" textAnchor="middle" fill="#FB923C" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                        VENTAS SITIO WEB
                      </text>

                      <text x="34" y="116" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">0x</text>
                      <text x="224" y="116" textAnchor="middle" fill="#FBBF24" fontSize="8.5" fontWeight="700" fontFamily="monospace">RENTABLE</text>
                    </svg>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 text-sm text-slate-300">
                  <span>Plano 01 + Plano 02</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FB923C]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca aquí para ver los números</span>
                  </span>
                </div>
              </div>

              {/* DORSO 2 */}
              <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 p-6 sm:p-7 rounded-2xl bg-[#0B1324] text-white border border-[#FBBF24]/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                    <span className="text-sm font-bold text-[#FBBF24]">
                      Ventas web · Mates y termos
                    </span>
                    <span className="text-sm font-mono font-bold text-white">
                      5,00x ROAS
                    </span>
                  </div>

                  <div className="divide-y divide-slate-800/90 text-base">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Estado y duración</span>
                      <span className="font-mono text-sm font-semibold text-white">Activa · 2 semanas</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Mensajes recibidos</span>
                      <span className="font-mono font-bold text-white">35</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Ventas web</span>
                      <span className="font-mono font-bold text-[#FBBF24]">7</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Inversión</span>
                      <span className="font-mono font-bold text-white">US$ 59</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Ventas totales</span>
                      <span className="font-mono font-extrabold text-emerald-400">US$ 296</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-300">
                  <span>Campaña ventas al sitio web</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FB923C]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca para volver</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* TARJETA 3: Rubro Motos (2 semanas, ticket alto por mensajes) */}
          <div
            className="[perspective:1200px] cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-pressed={!!flippedCards[2]}
            aria-label="Tarjeta Rubro Motos $60.000 USD en ventas. Toca para ver los números."
            onClick={() => handleToggle(2)}
            onKeyDown={(e) => handleKeyDown(e, 2)}
          >
            <div
              className={`grid preserve-3d transition-transform duration-500 ease-out h-full ${
                flippedCards[2] ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRENTE 3 */}
              <div className="col-start-1 row-start-1 backface-hidden p-6 sm:p-7 rounded-2xl bg-[#0F172A] text-white border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-sm font-semibold text-[#38BDF8]">
                      Mensajes · Rubro Motos (ticket alto)
                    </span>
                    <MessageCircle className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight mb-1">
                    $60.000 USD
                  </div>
                  <div className="text-sm font-mono font-bold text-[#38BDF8] mb-3">
                    Invertido: $31,32 USD · 1.915x ROAS
                  </div>

                  <p className="text-base text-slate-300 leading-relaxed mb-5">
                    Se vendieron 3 motos de alta gama de unos US$ 20.000 cada una, US$ 60.000 en total, a partir de consultas calificadas por WhatsApp. En anuncios se invirtieron unos US$ 31. La cuenta: 60.000 ÷ 31,32 = 1.915 veces lo invertido. Es un cálculo nuestro: Meta muestra las conversaciones y el gasto, no las ventas.
                  </p>

                  {/* Gráfico SVG de Área */}
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 mb-4">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                      <span>Curva en mensajes</span>
                      <span className="text-[#38BDF8] font-bold">205 chats · 3 ventas</span>
                    </div>
                    <svg viewBox="0 0 280 125" className="w-full h-32 overflow-visible" role="img" aria-label="Gráfico de ventas en mensajes alcanzando $60.000 USD">
                      <defs>
                        <linearGradient id="cyanAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.55" />
                          <stop offset="65%" stopColor="#2563EB" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="cyanStrokeGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="50%" stopColor="#06B6D4" />
                          <stop offset="100%" stopColor="#22D3EE" />
                        </linearGradient>
                      </defs>

                      <line x1="10" y1="22" x2="270" y2="22" stroke="#1E293B" strokeDasharray="3 3" />
                      <line x1="10" y1="58" x2="270" y2="58" stroke="#1E293B" strokeDasharray="3 3" />
                      <line x1="10" y1="94" x2="270" y2="94" stroke="#1E293B" />

                      <path
                        d="M 16 94 C 70 92, 110 82, 155 64 C 195 48, 225 30, 258 18 L 258 94 Z"
                        fill="url(#cyanAreaGrad)"
                      />

                      <path
                        d="M 16 94 C 70 92, 110 82, 155 64 C 195 48, 225 30, 258 18"
                        fill="none"
                        stroke="url(#cyanStrokeGrad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      <circle cx="16" cy="94" r="4" fill="#3B82F6" />
                      <circle cx="148" cy="66" r="4.5" fill="#06B6D4" />
                      <circle cx="258" cy="18" r="8" fill="#06B6D4" fillOpacity="0.25" />
                      <circle cx="258" cy="18" r="5" fill="#22D3EE" stroke="#0F172A" strokeWidth="2" />

                      <rect x="192" y="2" width="60" height="18" rx="5" fill="#06B6D4" />
                      <text x="222" y="14" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800" fontFamily="monospace">
                        1.915x
                      </text>

                      <text x="16" y="114" fill="#94A3B8" fontSize="9" fontFamily="monospace">Inicio</text>
                      <text x="122" y="114" fill="#94A3B8" fontSize="9" fontFamily="monospace">Semana 1</text>
                      <text x="226" y="114" fill="#22D3EE" fontSize="9" fontWeight="700" fontFamily="monospace">Semana 2</text>
                    </svg>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 text-sm text-slate-300">
                  <span>Plano 01 + Bonus Cierre</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca aquí para ver los números</span>
                  </span>
                </div>
              </div>

              {/* DORSO 3 */}
              <div className="col-start-1 row-start-1 backface-hidden rotate-y-180 p-6 sm:p-7 rounded-2xl bg-[#0B1324] text-white border border-[#38BDF8]/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                    <span className="text-sm font-bold text-[#38BDF8]">
                      Campaña a mensajes · Rubro Motos
                    </span>
                    <span className="text-sm font-mono font-bold text-white">
                      1.915x ROAS
                    </span>
                  </div>

                  <div className="divide-y divide-slate-800/90 text-base">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Estado y duración</span>
                      <span className="font-mono text-sm font-semibold text-white">Activa · 2 semanas</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Mensajes recibidos</span>
                      <span className="font-mono font-bold text-white">205</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Motos vendidas</span>
                      <span className="font-mono font-bold text-[#38BDF8]">3</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Inversión</span>
                      <span className="font-mono font-bold text-white">$31,32 USD</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="text-slate-400">Ventas totales</span>
                      <span className="font-mono font-extrabold text-emerald-400">$60.000 USD</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-300">
                  <span>Estructura + Cierre por chat</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8]">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>Toca para volver</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
