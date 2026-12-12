import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Sparkles, Sandwich, Pizza, UtensilsCrossed, ArrowRight } from 'lucide-react';
import { getCategories, getAllProducts } from '../../lib/db';
import { useCart } from '../../context/CartContext';
import ActionableProductCard from '../product/ActionableProductCard';

function getCategoryIcon(slug = '') {
  if (slug.includes('promo')) return Sparkles;
  if (slug.includes('papa')) return UtensilsCrossed;
  if (slug.includes('milanesa')) return Sandwich;
  if (slug.includes('tortilla')) return Pizza;
  return Flame;
}

const MenuExplorer = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCatId, setSelectedCatId] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    Promise.all([getCategories(), getAllProducts()]).then(([cats, prods]) => {
      setCategories(cats);
      setProducts(prods);
    });
  }, []);

  const menuCategories = categories.filter((c) => c.id !== 2);
  const activeProducts = products.filter((p) => p.categoria_id === selectedCatId);

  return (
    <section id="menu" className="scroll-mt-32 space-y-12">
      {/* 1. Tarjetas Grandes por Categoría (patrón Lo de Clau) */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-8 gap-2">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-[#ff007f]">
              Explorá por sección
            </span>
            <h2 className="font-display text-4xl md:text-5xl tracking-wider text-white mt-1 leading-none">
              NUESTRO MENÚ
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md">
            Entrá a cada categoría o elegí directo abajo entre Simple, Doble o Triple.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.slug);
            const count = products.filter((p) => p.categoria_id === cat.id).length;

            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="relative h-56 rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-white/10 hover:border-[#ff007f]/60 transition-all duration-300 hover:-translate-y-1 block"
              >
                <img
                  src={cat.imagen_bg}
                  alt={cat.nombre}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/img/placeholder-burger.svg';
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/55 to-black/20 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-[#ff007f]/40 flex items-center justify-center text-[#ff007f] group-hover:bg-[#ff007f] group-hover:text-white transition-colors shadow-neon">
                      <Icon size={20} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 text-zinc-200 border border-white/10">
                      {count} opciones
                    </span>
                  </div>
                  <h3 className="font-display text-3xl tracking-wider text-white leading-none">
                    {cat.nombre}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff007f] mt-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Ver sección</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. Carta Interactiva Completa con Tabs */}
      <div className="bg-[#121216]/80 border border-white/10 rounded-3xl p-5 sm:p-7 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-[#fbbf24]">
              Pedido rápido
            </span>
            <h3 className="font-display text-3xl md:text-4xl tracking-wider text-white mt-0.5 leading-none">
              ARMÁ TU PEDIDO AL INSTANTE
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {menuCategories.map((cat) => {
              const isSelected = selectedCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#ff007f] text-white border-[#ff007f] shadow-neon'
                      : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.nombre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {activeProducts.map((product) => (
            <ActionableProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuExplorer;
