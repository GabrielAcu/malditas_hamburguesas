import React from 'react';
import { MapPin, Navigation, Instagram, ExternalLink, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './ui/BrandLogo';

const Footer = () => {
  return (
    <footer className="w-full px-4 md:px-6 pb-8 md:pb-10">
      <div className="bg-[#121216] border border-[#ff007f]/25 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
          {/* Columna izquierda */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] font-extrabold text-[#ff007f]">
                  <MapPin size={12} /> {BRAND.address}
                </span>
                <h2 className="font-display text-3xl md:text-4xl tracking-wider text-white leading-none mt-1">
                  {BRAND.name}
                </h2>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              Retirá tu pedido por el local en Quilmes o armalo directo desde nuestra web con retiro o delivery.
            </p>

            {/* Horarios */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
              <Clock size={18} className="text-[#fbbf24] flex-shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-zinc-200 space-y-0.5">
                <p className="font-bold text-white">Horarios de atención</p>
                <p>Lunes a Sábado · 11:00 a 15:30 hs y 19:00 a 00:00 hs</p>
                <p className="text-zinc-400">Domingos cerrado</p>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff007f] hover:bg-[#d9006c] text-white font-bold text-xs md:text-sm shadow-neon transition-all active:scale-95"
              >
                <Navigation size={15} />
                <span>Cómo llegar</span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs md:text-sm transition-all active:scale-95"
              >
                <Instagram size={15} className="text-[#ff007f]" />
                <span>{BRAND.handle}</span>
              </a>
            </div>
          </div>

          {/* Columna derecha: Mapa */}
          <div className="md:col-span-6">
            <div className="w-full h-56 md:h-64 rounded-2xl overflow-hidden border border-white/15 shadow-lg bg-black/40">
              <iframe
                title="Ubicación de Malditas Hamburguesas en Quilmes"
                src={BRAND.googleMapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Pie */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
          <span>
            {BRAND.tagline} · {BRAND.subtitle}
          </span>
          <span className="flex flex-wrap items-center justify-center gap-1.5">
            <span>&copy; {new Date().getFullYear()} {BRAND.name} · Quilmes.</span>
            <span className="text-zinc-600">|</span>
            <span>
              Hecho por{' '}
              <a
                href={BRAND.studioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-white hover:text-[#ff007f] transition-colors"
              >
                <span>{BRAND.studioName}</span>
                <ExternalLink size={11} />
              </a>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
