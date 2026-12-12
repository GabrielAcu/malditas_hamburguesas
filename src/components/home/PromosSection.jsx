import React, { useState, useEffect } from 'react';
import { Flame, Plus, Sparkles } from 'lucide-react';
import { getPromos } from '../../lib/db';
import { useCart } from '../../context/CartContext';

const FILTER_TABS = ['Todas', 'Para 1', 'Para 2', 'Para compartir'];

const PromosSection = () => {
  const [promos, setPromos] = useState([]);
  const [activeFilter, setActiveFilter] = useState('Todas');
  const { addToCart } = useCart();

  useEffect(() => {
    getPromos().then(setPromos);
  }, []);

  const filteredPromos =
    activeFilter === 'Todas'
      ? promos
      : promos.filter((p) => p.tag === activeFilter);

  return (
    <section id="promos" aria-label="Promos Imperdibles" className="scroll-mt-32">
      <div className="bg-[#121216] border border-[#ff007f]/25 rounded-3xl p-5 sm:p-7 md:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#ff007f]/15 rounded-full blur-[110px] pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-extrabold text-[#ff007f]">
              <Sparkles size={14} /> ¡Promos Imperdibles!
            </span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wider text-white mt-1 leading-none">
              COMBOS PARA MATAR EL ANTOJO
            </h2>
            <p className="text-zinc-400 text-sm mt-1.5">
              Todas las promos salen con papas fritas bien crocantes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#ff007f] text-white border-[#ff007f] shadow-neon'
                      : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Promos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 relative z-10">
          {filteredPromos.map((promo) => (
            <div
              key={promo.id}
              className="group flex flex-col sm:flex-row bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-[#ff007f]/45 rounded-2xl overflow-hidden transition-all duration-300"
            >
              <div className="w-full sm:w-44 h-44 sm:h-auto flex-shrink-0 overflow-hidden bg-black/40 relative">
                <img
                  src={promo.imagen_url}
                  alt={promo.nombre}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/img/placeholder-burger.svg';
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {promo.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#ff007f] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-neon">
                    {promo.badge}
                  </span>
                )}
              </div>

              <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#fbbf24] font-bold uppercase tracking-wider mb-1">
                    <Flame size={13} />
                    <span>{promo.tag || 'Promo'}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                    {promo.nombre}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    {promo.descripcion}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
                  <span className="text-2xl font-extrabold text-[#fbbf24]">
                    ${Number(promo.precio).toLocaleString('es-AR')}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(promo)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ff007f] hover:bg-[#d9006c] text-white text-xs md:text-sm font-bold shadow-neon transition-all active:scale-95 cursor-pointer border-0"
                  >
                    <Plus size={16} />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromosSection;
