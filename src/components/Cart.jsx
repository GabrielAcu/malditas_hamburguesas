import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  ArrowLeft,
  Bike,
  Store,
  CheckCircle2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { createDemoOrder } from '../lib/db';

const SAVED_ADDR_KEY = 'malditas_saved_address';

const Cart = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    total,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState('cart');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    tipo_entrega: 'delivery',
    direccion: '',
    metodo_pago: 'Efectivo',
    aclaracion: '',
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED_ADDR_KEY) || '';
      if (saved) {
        setForm((prev) => ({ ...prev, direccion: prev.direccion || saved }));
      }
    } catch {
      // ignore
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (!isCartOpen) {
      setStep('cart');
    }
  }, [isCartOpen]);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (submitting || cart.length === 0) return;

    if (!form.nombre.trim()) return;
    if (form.tipo_entrega === 'delivery' && !form.direccion.trim()) return;

    setSubmitting(true);
    try {
      const direccionFinal =
        form.tipo_entrega === 'delivery'
          ? form.direccion.trim()
          : 'Retiro en el local (Andrés Baranda 1096, Quilmes)';

      if (form.tipo_entrega === 'delivery' && form.direccion.trim()) {
        try {
          localStorage.setItem(SAVED_ADDR_KEY, form.direccion.trim());
        } catch {
          // ignore
        }
      }

      const order = await createDemoOrder({
        total: Number(total),
        cliente_nombre: form.nombre.trim(),
        cliente_telefono: form.telefono.trim() || null,
        metodo_pago: form.metodo_pago,
        notas: form.aclaracion.trim() || null,
        detalles: {
          items: cart.map((item) => ({
            id: item.id,
            nombre: item.nombre,
            precio: Number(item.precio),
            cantidad: item.quantity,
          })),
          tipo_entrega: form.tipo_entrega,
          direccion_envio: direccionFinal,
          mensajes: [
            {
              de: 'local',
              texto:
                '¡Recibimos tu pedido en Malditas! En instantes lo confirmamos desde cocina.',
              fecha: new Date().toISOString(),
            },
          ],
        },
      });

      clearCart();
      setStep('cart');
      setIsCartOpen(false);
      navigate(`/pedido/${order.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  const sharedProps = {
    cart,
    total,
    step,
    setStep,
    form,
    setForm,
    submitting,
    updateQuantity,
    removeFromCart,
    handlePlaceOrder,
    close: () => setIsCartOpen(false),
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[60]"
          />

          {/* Mobile Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-[#121216] rounded-t-[26px] z-[70] max-h-[90vh] flex flex-col md:hidden border-t border-[#ff007f]/35"
          >
            <CartContent {...sharedProps} />
          </motion.div>

          {/* Desktop Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[420px] bg-[#121216] z-[70] shadow-2xl hidden md:flex flex-col border-l border-[#ff007f]/30"
          >
            <CartContent {...sharedProps} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CartContent = ({
  cart,
  total,
  step,
  setStep,
  form,
  setForm,
  submitting,
  updateQuantity,
  removeFromCart,
  handlePlaceOrder,
  close,
}) => (
  <>
    {/* Header */}
    <div className="p-5 border-b border-white/10 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {step === 'checkout' && (
          <button
            type="button"
            onClick={() => setStep('cart')}
            className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white bg-transparent border-0 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <h2 className="text-lg font-extrabold text-white flex items-center gap-2 m-0">
          <ShoppingCart className="text-[#ff007f]" size={20} />
          {step === 'cart' ? 'Tu Pedido' : 'Datos para Enviar'}
        </h2>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Cerrar carrito"
        className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors bg-transparent border-0 cursor-pointer"
      >
        <X size={22} />
      </button>
    </div>

    {step === 'cart' ? (
      <>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-4 py-14">
              <ShoppingCart size={44} className="opacity-40 text-[#ff007f]" />
              <p className="text-sm">Tu pedido todavía está vacío</p>
              <button
                type="button"
                onClick={close}
                className="px-5 py-2 rounded-full bg-[#ff007f] text-white text-sm font-bold border-0 cursor-pointer shadow-neon"
              >
                Explorar Menú
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <motion.div
                layout
                key={item.cartKey}
                className="bg-white/[0.04] rounded-2xl p-3 flex gap-3 items-center border border-white/10"
              >
                <div className="w-14 h-14 bg-black/40 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.imagen_url || '/img/placeholder-burger.svg'}
                    alt={item.nombre}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/img/placeholder-burger.svg';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-bold text-sm truncate m-0">
                    {item.nombre}
                  </h4>
                  <p className="text-[#fbbf24] font-extrabold text-sm m-0 mt-0.5">
                    ${(Number(item.precio) * item.quantity).toLocaleString('es-AR')}
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-black/40 rounded-xl p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.cartKey, -1)}
                    disabled={item.quantity <= 1}
                    aria-label="Restar cantidad"
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-[#ff007f] disabled:opacity-30 bg-transparent border-0 cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-white font-bold w-5 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.cartKey, 1)}
                    aria-label="Sumar cantidad"
                    className="w-7 h-7 flex items-center justify-center text-white hover:text-[#ff007f] bg-transparent border-0 cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.cartKey)}
                  aria-label="Quitar producto"
                  className="text-zinc-400 hover:text-red-400 p-1.5 bg-transparent border-0 cursor-pointer"
                >
                  <Trash2 size={17} />
                </button>
              </motion.div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-[#0d0d10]">
            <div className="flex justify-between items-end mb-4">
              <span className="text-zinc-400 font-medium text-sm">Total estimado</span>
              <span className="text-2xl font-extrabold text-[#fbbf24]">
                ${Number(total).toLocaleString('es-AR')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full bg-[#ff007f] hover:bg-[#d9006c] text-white font-extrabold py-3.5 rounded-xl shadow-neon transition-all cursor-pointer border-0 text-base"
            >
              Continuar con mi Pedido →
            </button>
          </div>
        )}
      </>
    ) : (
      <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Tipo de entrega */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setForm({ ...form, tipo_entrega: 'delivery' })}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                form.tipo_entrega === 'delivery'
                  ? 'bg-[#ff007f] text-white border-[#ff007f] shadow-neon'
                  : 'bg-white/5 text-zinc-300 border-white/10'
              }`}
            >
              <Bike size={18} /> Delivery
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, tipo_entrega: 'retiro' })}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                form.tipo_entrega === 'retiro'
                  ? 'bg-[#ff007f] text-white border-[#ff007f] shadow-neon'
                  : 'bg-white/5 text-zinc-300 border-white/10'
              }`}
            >
              <Store size={18} /> Retiro en local
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Tu Nombre *
            </label>
            <input
              type="text"
              required
              placeholder="Ej: Martín Gómez"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              WhatsApp / Teléfono *
            </label>
            <input
              type="tel"
              required
              placeholder="Ej: 11 5555-4444"
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
            />
          </div>

          {form.tipo_entrega === 'delivery' && (
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Dirección en Quilmes / Zona *
              </label>
              <input
                type="text"
                required
                placeholder="Calle, altura, entre calles o depto..."
                value={form.direccion}
                onChange={(e) => setForm({ ...form, direccion: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              ¿Cómo vas a pagar?
            </label>
            <select
              value={form.metodo_pago}
              onChange={(e) => setForm({ ...form, metodo_pago: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#1c1c22] border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
            >
              <option value="Efectivo">💵 Efectivo</option>
              <option value="Transferencia">🏦 Transferencia</option>
              <option value="Mercado Pago">💳 Mercado Pago</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Aclaraciones (opcional)
            </label>
            <input
              type="text"
              placeholder="Ej: Sin cebolla, timbre roto, pago con $20.000..."
              value={form.aclaracion}
              onChange={(e) => setForm({ ...form, aclaracion: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
            />
          </div>
        </div>

        <div className="p-5 border-t border-white/10 bg-[#0d0d10]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-zinc-400 text-sm">Total a pagar</span>
            <span className="text-2xl font-extrabold text-[#fbbf24]">
              ${Number(total).toLocaleString('es-AR')}
            </span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#16a34a] hover:bg-[#15803d] text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border-0 text-base disabled:opacity-60"
          >
            <CheckCircle2 size={20} />
            {submitting ? 'Generando pedido...' : 'Enviar Pedido (Demo)'}
          </button>
        </div>
      </form>
    )}
  </>
);

export default Cart;
