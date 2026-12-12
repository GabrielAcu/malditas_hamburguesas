import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flame, X, MapPin } from 'lucide-react';
import { BRAND } from '../../config/brand';

const SLIDES = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    badge: '😈 Malditas Hamburguesas · Quilmes',
    title: 'EL ANTOJO TIENE NOMBRE',
    subtitle:
      'Hamburguesas que crean adicción. Elegí Simple, Doble o Triple — todos los combos salen con papas fritas.',
    cta: 'Ver el Menú',
    targetId: 'menu',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1400&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 ¡Promos Imperdibles!',
    title: 'COMBOS PARA COMPARTIR',
    subtitle:
      'Combos dobles, triples y packs x4 con papas fritas desde $8.000. Armá tu pedido en segundos.',
    cta: 'Ver Promos',
    targetId: 'promos',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    badge: '🍟 Papas, Milanesas & Más',
    title: 'CHEDDAR, BACON Y MILAPIZZA',
    subtitle:
      'Bandejas bien cargadas, sánguches de milanesa malditos, milapizza para 3-4 y tortillas rellenas.',
    cta: 'Explorar Carta',
    targetId: 'menu',
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [showPromoPill, setShowPromoPill] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Destacados de Malditas Hamburguesas"
      className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl border border-[#ff007f]/30 my-4 md:my-6 group"
    >
      <div className="relative h-[440px] md:h-[520px] w-full bg-[#121216]">
        {/* Floating Location/Hours Pill */}
        {showPromoPill && (
          <div className="absolute top-4 left-4 md:top-6 md:left-8 z-20 flex items-center gap-2 bg-[#09090b]/85 border border-[#ff007f]/45 text-white px-3.5 py-2 rounded-full shadow-neon text-xs md:text-sm font-semibold backdrop-blur-md">
            <MapPin size={14} className="text-[#ff007f] flex-shrink-0" />
            <span className="truncate max-w-[230px] sm:max-w-none">
              {BRAND.address} · Lun a Sáb
            </span>
            <button
              type="button"
              onClick={() => setShowPromoPill(false)}
              aria-label="Cerrar aviso"
              className="ml-1 text-zinc-400 hover:text-white transition-colors bg-transparent border-0 cursor-pointer p-0.5"
            >
              <X size={14} />
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img
              src={SLIDES[current].mobileImage}
              alt={SLIDES[current].title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/img/placeholder-burger.svg';
              }}
              className="w-full h-full object-cover md:hidden block"
            />
            <img
              src={SLIDES[current].image}
              alt={SLIDES[current].title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/img/placeholder-burger.svg';
              }}
              className="w-full h-full object-cover hidden md:block"
            />

            {/* High-Contrast Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-black/25 md:bg-gradient-to-r md:from-[#09090b]/95 md:via-[#09090b]/70 md:to-transparent flex flex-col justify-end md:justify-center p-6 md:p-14">
              <div className="max-w-xl">
                <motion.span
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-extrabold text-[#ff007f] mb-2"
                >
                  <Flame size={14} />
                  {SLIDES[current].badge}
                </motion.span>

                <motion.h1
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="font-display text-white text-5xl sm:text-6xl md:text-7xl tracking-wider leading-[0.95] mb-3 md:mb-4 drop-shadow-lg"
                >
                  {SLIDES[current].title}
                </motion.h1>

                <motion.p
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-zinc-200 text-sm md:text-lg mb-6 md:mb-8 leading-relaxed max-w-md"
                >
                  {SLIDES[current].subtitle}
                </motion.p>

                <motion.div
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo(SLIDES[current].targetId)}
                    className="bg-[#ff007f] hover:bg-[#d9006c] text-white px-7 py-3.5 rounded-full font-extrabold text-xs md:text-sm uppercase tracking-wider shadow-neon transition-all duration-300 active:scale-95 cursor-pointer border-0"
                  >
                    {SLIDES[current].cta}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('contacto')}
                    className="px-6 py-3.5 rounded-full font-bold text-xs md:text-sm text-white border border-white/25 bg-black/40 backdrop-blur-md hover:border-[#ff007f]/60 hover:bg-white/10 transition-all cursor-pointer"
                  >
                    Cómo llegar
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide anterior"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#ff007f] text-white items-center justify-center backdrop-blur-md border border-white/15 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Slide siguiente"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#ff007f] text-white items-center justify-center backdrop-blur-md border border-white/15 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Ir a ${slide.title}`}
              className={`h-2 rounded-full transition-all border-0 cursor-pointer ${
                current === idx
                  ? 'bg-[#ff007f] w-8 shadow-neon'
                  : 'bg-white/40 w-2 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
