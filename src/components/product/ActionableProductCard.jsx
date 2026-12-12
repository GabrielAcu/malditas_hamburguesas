import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame } from 'lucide-react';

const ActionableProductCard = ({ product, onAdd }) => {
  const hasVariants = Array.isArray(product.variantes) && product.variantes.length > 0;
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeVariant = hasVariants ? product.variantes[selectedIdx] : null;
  const displayPrice = Number(activeVariant?.precio ?? product.precio ?? 0);

  return (
    <div className="group relative bg-[#121216] hover:bg-[#17171d] border border-white/10 hover:border-[#ff007f]/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg">
      {/* Image Section */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-black/40">
        <img
          src={product.imagen_url || '/img/placeholder-burger.svg'}
          alt={product.nombre}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/img/placeholder-burger.svg';
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/25" />

        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#ff007f] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-neon">
            {product.badge}
          </span>
        )}

        {product.incluyeFritas && (
          <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/75 border border-[#fbbf24]/40 text-[#fbbf24] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
            <Flame size={11} /> Incluye papas fritas
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="flex-1 p-4 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-white font-extrabold text-base md:text-lg leading-tight">
            {product.nombre}
          </h3>
          <p className="text-zinc-400 text-xs md:text-sm mt-1.5 leading-relaxed line-clamp-2">
            {product.descripcion}
          </p>

          {/* Selector Simple / Doble / Triple */}
          {hasVariants && (
            <div className="mt-3">
              <div className="grid grid-cols-3 gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                {product.variantes.map((variant, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold uppercase tracking-wide transition-all cursor-pointer border-0 ${
                        active
                          ? 'bg-[#ff007f] text-white shadow-neon'
                          : 'bg-transparent text-zinc-400 hover:text-white'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer price + Add CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div>
            {hasVariants && (
              <span className="block text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                Combo {activeVariant.label}
              </span>
            )}
            <span className="text-xl md:text-2xl font-extrabold text-[#fbbf24]">
              ${displayPrice.toLocaleString('es-AR')}
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => onAdd(product, activeVariant)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#ff007f] hover:bg-[#d9006c] text-white text-xs md:text-sm font-extrabold shadow-neon transition-colors cursor-pointer border-0"
          >
            <Plus size={16} />
            <span>Agregar</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ActionableProductCard;
