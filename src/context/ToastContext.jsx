import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X, ShoppingBag } from 'lucide-react';

const ToastContext = createContext({});

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, description, type = 'success', actionLabel, onAction, duration = 3200 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, type, actionLabel, onAction }]);
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}

      <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-[90] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon =
              toast.type === 'error'
                ? AlertCircle
                : toast.type === 'info'
                ? Info
                : CheckCircle2;

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto bg-[#141418]/95 backdrop-blur-xl border border-[#ff007f]/45 shadow-neon rounded-2xl p-3.5 flex items-center gap-3 text-white"
              >
                <div className="w-9 h-9 rounded-xl bg-[#ff007f]/20 border border-[#ff007f]/40 flex items-center justify-center text-[#ff007f] flex-shrink-0">
                  <Icon size={18} />
                </div>

                <div className="flex-1 min-w-0">
                  {toast.title && (
                    <p className="text-sm font-bold text-white truncate">{toast.title}</p>
                  )}
                  {toast.description && (
                    <p className="text-xs text-zinc-400 truncate mt-0.5">{toast.description}</p>
                  )}
                </div>

                {toast.actionLabel && toast.onAction && (
                  <button
                    type="button"
                    onClick={() => {
                      toast.onAction();
                      removeToast(toast.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#ff007f] hover:bg-[#d9006c] text-white text-xs font-bold transition-colors flex-shrink-0"
                  >
                    <ShoppingBag size={12} />
                    <span>{toast.actionLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Cerrar notificación"
                  className="p-1 text-zinc-400 hover:text-white transition-colors flex-shrink-0"
                >
                  <X size={15} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
