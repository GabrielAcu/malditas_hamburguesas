import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'malditas_cart_v1';

const CartContext = createContext({});

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { addToast } = useToast();
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const total = cart.reduce(
    (acc, item) => acc + Number(item.precio || 0) * Number(item.quantity || 0),
    0
  );
  const cartCount = cart.reduce((acc, item) => acc + Number(item.quantity || 0), 0);

  const addToCart = (product, variantObj = null, { openDrawer = false } = {}) => {
    const variantLabel = variantObj?.label || product.variante || '';
    const unitPrice = Number(variantObj?.precio ?? product.precio ?? 0);
    const cartKey = `${product.id}-${variantLabel || 'base'}`;
    const displayName = variantLabel
      ? `${product.nombre} (${variantLabel})`
      : product.nombre;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          cartKey,
          nombre: displayName,
          baseNombre: product.nombre,
          variante: variantLabel || null,
          precio: unitPrice,
          imagen_url: product.imagen_url,
          quantity: 1,
        },
      ];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else if (addToast) {
      addToast({
        title: `Agregado: ${displayName}`,
        description: `$${unitPrice.toLocaleString('es-AR')} · Listo en tu pedido`,
        type: 'success',
        actionLabel: 'Ver carrito',
        onAction: () => setIsCartOpen(true),
      });
    }
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartKey !== cartKey) return item;
        const nextQty = item.quantity + delta;
        if (nextQty < 1) return item;
        return { ...item, quantity: nextQty };
      })
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        cartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
