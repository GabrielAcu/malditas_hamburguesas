import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { getCategories, getCategoryById, getProductsByCategory } from '../lib/db';
import { useCart } from '../context/CartContext';
import ActionableProductCard from '../components/product/ActionableProductCard';

const CategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getCategories(), getCategoryById(id), getProductsByCategory(id)])
      .then(([allCats, cat, prods]) => {
        if (!active) return;
        setCategories(allCats);
        setCategory(cat);
        setProducts(prods);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#ff007f]" size={44} />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-white px-4 text-center">
        <p className="text-lg font-bold">Categoría no encontrada.</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-4 px-5 py-2.5 rounded-full bg-[#ff007f] text-white font-bold text-sm border-0 cursor-pointer shadow-neon"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 md:pb-12">
      {/* Header Hero */}
      <div className="relative h-52 md:h-64 overflow-hidden md:rounded-3xl md:mx-6 md:mt-4 border-b md:border border-[#ff007f]/30">
        <img
          src={category.imagen_bg || '/img/placeholder-burger.svg'}
          alt={category.nombre}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/img/placeholder-burger.svg';
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-black/25" />

        <div className="absolute top-4 left-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 bg-black/60 hover:bg-[#ff007f] backdrop-blur-md px-3.5 py-2 rounded-full text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Inicio</span>
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider leading-none drop-shadow-lg"
          >
            {category.nombre}
          </motion.h1>
          <p className="text-zinc-300 text-xs sm:text-sm md:text-base mt-2 max-w-xl">
            {category.descripcion} · <span className="text-[#fbbf24] font-bold">{products.length} opciones</span>
          </p>
        </div>
      </div>

      {/* Category Switcher Pills */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((cat) => {
            const isCurrent = cat.id === category.id;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap transition-all border ${
                  isCurrent
                    ? 'bg-[#ff007f] text-white border-[#ff007f] shadow-neon'
                    : 'bg-white/[0.04] text-zinc-300 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.nombre}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ActionableProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
