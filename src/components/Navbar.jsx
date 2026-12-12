import React from 'react';
import { ShoppingCart, User, Instagram } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BRAND } from '../config/brand';
import BrandLogo from './ui/BrandLogo';

const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const handleScrollTo = (id) => {
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 160);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="hidden md:block w-full bg-[#09090b]/90 backdrop-blur-xl border-b border-[#ff007f]/20 shadow-lg">
      {/* Top Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-[#99004d] via-[#ff007f] to-[#99004d] text-white text-xs font-bold tracking-widest text-center py-2 px-4 uppercase">
        😈 {BRAND.tagline} • {BRAND.hoursShort} • {BRAND.address} 🍔
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <BrandLogo size="md" className="transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-marker text-xl text-white tracking-wide">
              Malditas
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#ff007f] font-extrabold mt-0.5">
              Hamburguesas
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="flex items-center gap-7">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`text-sm font-semibold transition-colors ${
              isHome ? 'text-white' : 'text-zinc-300 hover:text-white'
            }`}
          >
            Inicio
          </Link>

          <button
            type="button"
            onClick={() => handleScrollTo('promos')}
            className="text-sm font-semibold text-zinc-300 hover:text-[#ff007f] transition-colors bg-transparent border-0 cursor-pointer"
          >
            Promos
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('menu')}
            className="text-sm font-semibold text-zinc-300 hover:text-[#ff007f] transition-colors bg-transparent border-0 cursor-pointer"
          >
            Menú
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('nosotros')}
            className="text-sm font-semibold text-zinc-300 hover:text-[#ff007f] transition-colors bg-transparent border-0 cursor-pointer"
          >
            El Local
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('contacto')}
            className="text-sm font-semibold text-zinc-300 hover:text-[#ff007f] transition-colors bg-transparent border-0 cursor-pointer"
          >
            Ubicación
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram Malditas Hamburguesas"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#ff007f]/20 border border-white/10 hover:border-[#ff007f]/50 flex items-center justify-center text-zinc-300 hover:text-[#ff007f] transition-all"
          >
            <Instagram size={18} />
          </a>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-bold transition-all cursor-pointer"
          >
            <ShoppingCart size={17} className="text-[#ff007f]" />
            <span>Pedido</span>
            {cartCount > 0 && (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#ff007f] text-white text-xs font-extrabold flex items-center justify-center shadow-neon">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/login"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#ff007f] hover:bg-[#d9006c] text-white text-sm font-bold shadow-neon transition-all"
          >
            <User size={16} />
            <span>Ingresar</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
