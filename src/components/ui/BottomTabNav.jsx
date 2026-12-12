import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home as HomeIcon, Flame, UtensilsCrossed, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const BottomTabNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, setIsCartOpen } = useCart();

  const handleGoToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 160);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Navegación móvil"
      className="fixed bottom-0 left-0 right-0 bg-[#111115]/95 backdrop-blur-xl border-t border-[#ff007f]/25 shadow-up md:hidden z-50"
    >
      <div className="flex justify-around items-center h-16 px-2">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
            location.pathname === '/' ? 'text-[#ff007f]' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <div className="relative">
            <HomeIcon className="h-5 w-5" />
            {location.pathname === '/' && (
              <motion.div
                layoutId="active-tab-malditas"
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#ff007f] rounded-full shadow-neon"
              />
            )}
          </div>
          <span className="text-[11px] font-semibold">Inicio</span>
        </Link>

        <button
          type="button"
          onClick={() => handleGoToSection('promos')}
          className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-400 hover:text-[#ff007f] bg-transparent border-0 cursor-pointer"
        >
          <Flame className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Promos</span>
        </button>

        <button
          type="button"
          onClick={() => handleGoToSection('menu')}
          className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-400 hover:text-[#ff007f] bg-transparent border-0 cursor-pointer"
        >
          <UtensilsCrossed className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Menú</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center w-full h-full gap-1 text-zinc-400 hover:text-[#ff007f] bg-transparent border-0 cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 bg-[#ff007f] text-[10px] text-white font-extrabold flex items-center justify-center rounded-full shadow-neon">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold">Carrito</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomTabNav;
