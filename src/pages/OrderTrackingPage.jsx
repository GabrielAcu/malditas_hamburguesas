import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Flame,
  Truck,
  CheckCircle2,
  XCircle,
  Send,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import { getDemoOrder, updateDemoOrder } from '../lib/db';
import { BRAND } from '../config/brand';

const STEPS = [
  {
    key: 'pendiente',
    label: 'Recibido',
    desc: 'Esperando confirmación del local...',
    icon: Clock,
  },
  {
    key: 'en_preparacion',
    label: 'En plancha',
    desc: '¡Pedido aceptado! Ya estamos preparando tus hamburguesas.',
    icon: Flame,
  },
  {
    key: 'en_camino',
    label: 'En camino / Listo',
    desc: 'Tu pedido ya salió o está listo para retirar por Andrés Baranda 1096.',
    icon: Truck,
  },
  {
    key: 'entregado',
    label: 'Entregado',
    desc: '¡Gracias por elegir Malditas Hamburguesas!',
    icon: CheckCircle2,
  },
];

const OrderTrackingPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(true);
    getDemoOrder(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdvanceStatus = async () => {
    if (!order) return;
    const idx = STEPS.findIndex((s) => s.key === order.estado);
    const nextStep = STEPS[(idx + 1) % STEPS.length];
    const autoMsg =
      nextStep.key === 'en_preparacion'
        ? '🔥 ¡Tu Maldita ya está en la plancha!'
        : nextStep.key === 'en_camino'
        ? '🛵 ¡Tu pedido salió para tu domicilio!'
        : nextStep.key === 'entregado'
        ? '😈 ¡Entregado! Que lo disfrutes.'
        : '⏳ Pedido nuevamente en espera.';

    const existingMsgs = Array.isArray(order.detalles?.mensajes)
      ? order.detalles.mensajes
      : [];

    const updated = await updateDemoOrder(order.id, {
      estado: nextStep.key,
      detalles: {
        mensajes: [
          ...existingMsgs,
          { de: 'local', texto: autoMsg, fecha: new Date().toISOString() },
        ],
      },
    });
    if (updated) setOrder(updated);
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !order) return;
    const existingMsgs = Array.isArray(order.detalles?.mensajes)
      ? order.detalles.mensajes
      : [];
    const updated = await updateDemoOrder(order.id, {
      detalles: {
        mensajes: [
          ...existingMsgs,
          { de: 'cliente', texto: replyText.trim(), fecha: new Date().toISOString() },
        ],
      },
    });
    if (updated) {
      setOrder(updated);
      setReplyText('');
    }
  };

  const handleCopySummary = () => {
    if (!order) return;
    const items = Array.isArray(order.detalles?.items) ? order.detalles.items : [];
    const lines = [
      `*Pedido #${order.id} — ${BRAND.name}*`,
      ...items.map(
        (i) =>
          `• ${i.cantidad}x ${i.nombre} ($${(
            Number(i.precio) * Number(i.cantidad)
          ).toLocaleString('es-AR')})`
      ),
      `Total: $${Number(order.total).toLocaleString('es-AR')} (${order.metodo_pago})`,
      `Cliente: ${order.cliente_nombre}`,
      `Entrega: ${order.detalles?.direccion_envio || 'Retiro en local'}`,
      order.notas ? `Notas: ${order.notas}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard?.writeText(lines).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-zinc-300">
        Cargando seguimiento de tu pedido...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 text-white">
        <XCircle size={48} className="text-[#ff007f] mb-3" />
        <h2 className="text-2xl font-bold mb-2">No encontramos ese pedido demo</h2>
        <p className="text-zinc-400 text-sm mb-6">
          Armá un pedido desde el menú para ver la pantalla de seguimiento en vivo.
        </p>
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-[#ff007f] text-white font-bold shadow-neon"
        >
          Volver al Menú
        </Link>
      </div>
    );
  }

  const currentStepIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.key === order.estado)
  );
  const activeStepInfo = STEPS[currentStepIdx] || STEPS[0];
  const items = Array.isArray(order.detalles?.items) ? order.detalles.items : [];
  const mensajes = Array.isArray(order.detalles?.mensajes)
    ? order.detalles.mensajes
    : [];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24 text-white">
      <div className="flex items-center justify-between mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-zinc-300 hover:text-white text-sm font-semibold"
        >
          <ArrowLeft size={18} /> Volver al menú
        </Link>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 rounded-full cursor-pointer"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          <span>{copied ? '¡Copiado para WhatsApp!' : 'Copiar resumen'}</span>
        </button>
      </div>

      {/* Barra Modo Boceto / Simulador */}
      <div className="mb-5 p-4 rounded-2xl bg-[#ff007f]/15 border border-[#ff007f]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-extrabold text-[#ff007f] uppercase tracking-wider text-xs">
            <Sparkles size={13} /> Modo Boceto (Demo sin BD)
          </span>
          <p className="text-zinc-200 mt-0.5">
            Probá cómo el cliente ve avanzar su pedido en vivo cuando el local actualiza el estado.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdvanceStatus}
          className="px-4 py-2.5 rounded-xl bg-[#ff007f] hover:bg-[#d9006c] text-white font-extrabold text-xs uppercase tracking-wider border-0 cursor-pointer shadow-neon flex-shrink-0"
        >
          Simular siguiente estado →
        </button>
      </div>

      {/* Tarjeta de Estado Principal */}
      <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl mb-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs uppercase tracking-widest text-[#ff007f] font-extrabold">
            Seguimiento en vivo
          </span>
          <span className="text-sm font-extrabold bg-white/10 px-3 py-1 rounded-full">
            Pedido #{order.id}
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl tracking-wider text-white mb-2 leading-none">
          {activeStepInfo.label}
        </h1>
        <p className="text-zinc-300 text-sm md:text-base mb-6">{activeStepInfo.desc}</p>

        {/* Progress Steps */}
        <div className="grid grid-cols-4 gap-2">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const done = idx <= currentStepIdx;
            return (
              <div key={step.key} className="flex flex-col items-center text-center gap-1.5">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                    done
                      ? 'bg-[#ff007f] border-[#ff007f] text-white shadow-neon'
                      : 'bg-white/5 border-white/15 text-zinc-500'
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span
                  className={`text-[11px] font-bold ${
                    done ? 'text-white' : 'text-zinc-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mensajes con el Local */}
      <div className="bg-[#121216] border border-white/10 rounded-3xl p-5 md:p-6 mb-6">
        <h2 className="text-base font-extrabold text-white flex items-center gap-2 mb-3">
          <MessageSquare size={18} className="text-[#ff007f]" />
          Mensajes con {BRAND.shortName}
        </h2>

        <div className="space-y-2.5 mb-4">
          {mensajes.map((msg, idx) => {
            const isLocal = msg.de === 'local';
            return (
              <div
                key={idx}
                className={`p-3 rounded-2xl text-sm ${
                  isLocal
                    ? 'bg-[#ff007f]/15 border border-[#ff007f]/35 text-white'
                    : 'bg-white/10 text-zinc-100 ml-6'
                }`}
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#fbbf24] mb-0.5">
                  {isLocal ? `😈 ${BRAND.shortName}` : '👤 Vos'}
                </div>
                <div>{msg.texto}</div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSendReply} className="flex gap-2">
          <input
            type="text"
            placeholder="Escribí una aclaración o consulta..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
          />
          <button
            type="submit"
            disabled={!replyText.trim()}
            className="px-4 py-2.5 rounded-xl bg-[#ff007f] hover:bg-[#d9006c] text-white font-bold text-sm inline-flex items-center gap-1.5 border-0 cursor-pointer disabled:opacity-50"
          >
            <Send size={15} /> Enviar
          </button>
        </form>
      </div>

      {/* Resumen */}
      <div className="bg-[#121216] border border-white/10 rounded-3xl p-6">
        <h2 className="text-base font-extrabold text-white mb-4">Detalle de tu Pedido</h2>
        <div className="space-y-2 text-sm mb-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-zinc-200">
              <span>
                {item.cantidad || 1}x {item.nombre}
              </span>
              <span className="font-bold">
                ${(Number(item.precio || 0) * Number(item.cantidad || 1)).toLocaleString('es-AR')}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center border-t border-white/10 pt-3 text-lg font-extrabold text-[#fbbf24]">
          <span>Total ({order.metodo_pago || 'Efectivo'})</span>
          <span>${Number(order.total || 0).toLocaleString('es-AR')}</span>
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 text-xs text-zinc-400 space-y-1">
          <div>
            <strong className="text-zinc-200">Cliente:</strong> {order.cliente_nombre}
          </div>
          <div>
            <strong className="text-zinc-200">Entrega:</strong>{' '}
            {order.detalles?.direccion_envio || 'Retiro en local'}
          </div>
          {order.notas && (
            <div>
              <strong className="text-zinc-200">Aclaraciones:</strong> {order.notas}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
