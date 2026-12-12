import React from 'react';
import { Flame, Zap, MapPin } from 'lucide-react';
import HeroCarousel from '../components/home/HeroCarousel';
import PromosSection from '../components/home/PromosSection';
import MenuExplorer from '../components/home/MenuExplorer';
import AboutUs from '../components/home/AboutUs';
import Footer from '../components/Footer';
import { BRAND } from '../config/brand';

const VALUE_BADGES = [
  {
    icon: Flame,
    title: 'Combos con Fritas',
    desc: 'Todas nuestras hamburguesas salen acompañadas de papas fritas bien crocantes.',
  },
  {
    icon: Zap,
    title: 'Simple, Doble o Triple',
    desc: 'Elegí la cantidad de carne y sumá cheddar, panceta, huevo o salsa picante.',
  },
  {
    icon: MapPin,
    title: 'Quilmes · Andrés Baranda 1096',
    desc: `${BRAND.hoursShort}. Retiro en local o delivery.`,
  },
];

const Home = () => {
  return (
    <div className="w-full pb-20 md:pb-0">
      <div className="px-4 md:px-6 space-y-10 md:space-y-14">
        {/* 1. Hero Editorial */}
        <HeroCarousel />

        {/* 2. Value Badges */}
        <section
          aria-label="Diferenciales de Malditas Hamburguesas"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5"
        >
          {VALUE_BADGES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-4 bg-[#121216] hover:bg-[#17171d] border border-white/10 hover:border-[#ff007f]/40 rounded-2xl p-5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-[#ff007f]/15 border border-[#ff007f]/40 flex items-center justify-center flex-shrink-0 text-[#ff007f] shadow-neon">
                <Icon size={22} />
              </div>
              <div>
                <h2 className="text-white font-extrabold text-sm md:text-base tracking-wide">
                  {title}
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm leading-snug mt-0.5">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* 3. Promos Imperdibles */}
        <PromosSection />

        {/* 4. Categorías + Carta Interactiva */}
        <MenuExplorer />

        {/* 5. Sobre el Local */}
        <AboutUs />
      </div>

      {/* 6. Footer / Ubicación */}
      <div id="contacto" className="mt-14 scroll-mt-28">
        <Footer />
      </div>
    </div>
  );
};

export default Home;
