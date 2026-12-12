import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import BrandLogo from './BrandLogo';

const TopBar = () => {
  const { setIsCartOpen, cartCount } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#09090b]/90 backdrop-blur-xl z-50 border-b border-[#ff007f]/25 flex items-center justify-between px-4 md:hidden">
      <Link to="/" className="flex items-center gap-2.5">
        <BrandLogo size="sm" />
        <div className="flex flex-col leading-none">
          <span className="font-marker text-base text-white">Malditas</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#ff007f]">
            Quilmes
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label="Abrir carrito"
          className="relative flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold active:scale-95 transition-transform"
        >
          <ShoppingCart size={17} className="text-[#ff007f]" />
          <span>Pedido</span>
          {cartCount > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff007f] text-[10px] text-white font-extrabold flex items-center justify-center shadow-neon">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default TopBar;
