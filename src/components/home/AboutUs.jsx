import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock } from 'lucide-react';
import { BRAND } from '../../config/brand';

const HIGHLIGHTS = [
  'Todos los combos de hamburguesas salen con papas fritas',
  'Opciones Simple, Doble y Triple para el hambre que tengas',
  'Retiro en el local de Quilmes o delivery en la zona',
];

const AboutUs = () => {
  return (
    <section id="nosotros" aria-label="Sobre Malditas Hamburguesas" className="scroll-mt-32 py-2 overflow-hidden">
      <div className="bg-[#121216] rounded-3xl p-6 md:p-12 border border-[#ff007f]/25 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#ff007f]/15 rounded-full blur-[110px] pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="w-full md:w-5/12"
          >
            <div className="relative aspect-[4/3] md:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-[#ff007f]/30 group">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
                alt="Malditas Hamburguesas Quilmes"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/img/placeholder-burger.svg';
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block font-marker text-sm md:text-base text-[#ff007f] bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#ff007f]/40 shadow-neon">
                  “{BRAND.neonQuote}”
                </span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="w-full md:w-7/12"
          >
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-[#ff007f]">
              Nuestro Local en Quilmes
            </span>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider text-white mt-2 mb-4 leading-none">
              HAMBURGUESAS QUE CREAN <span className="text-[#ff007f]">ADICCIÓN</span>
            </h2>
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6">
              En <strong className="text-white">{BRAND.name}</strong> prendemos la plancha al mediodía y a la noche en{' '}
              <strong className="text-white">{BRAND.address}</strong>. Burgers cargadas de cheddar y panceta,
              bandejas de papas explosivas, sánguches de milanesa y milapizzas para compartir.
            </p>

            <ul className="space-y-3 mb-7">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-zinc-200 text-sm md:text-base">
                  <span className="w-6 h-6 rounded-full bg-[#ff007f]/20 border border-[#ff007f]/40 text-[#ff007f] flex items-center justify-center flex-shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BRAND.hoursDetail.map((h) => (
                <div
                  key={h.label}
                  className="px-4 py-3 bg-white/[0.04] rounded-2xl border border-white/10"
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#fbbf24]">
                    <Clock size={12} />
                    <span>{h.label}</span>
                  </div>
                  <span className="block text-xs text-zinc-200 font-semibold mt-1">
                    {h.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
