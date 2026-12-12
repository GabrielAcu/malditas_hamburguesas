// Capa de acceso a datos para el primer boceto (sin conexión a Neon todavía).
// Mantiene contratos compatibles con el backend /api/db + Neon de Lo de Clau
// para conectar PostgreSQL en la siguiente etapa sin reescribir la UI.

import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '../data/mockMenu';

const DEMO_ORDERS_KEY = 'malditas_demo_orders';
const LAST_ORDER_KEY = 'malditas_last_order_id';

function readDemoOrders() {
  try {
    const raw = localStorage.getItem(DEMO_ORDERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeDemoOrders(ordersMap) {
  try {
    localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(ordersMap));
  } catch {
    // ignore storage errors
  }
}

export async function getCategories() {
  return [...MOCK_CATEGORIES].sort((a, b) => a.orden - b.orden);
}

export async function getCategoryById(id) {
  const numId = Number(id);
  return (
    MOCK_CATEGORIES.find((cat) => cat.id === numId || cat.slug === String(id)) || null
  );
}

export async function getProductsByCategory(catId) {
  const category = await getCategoryById(catId);
  if (!category) return [];
  return MOCK_PRODUCTS.filter((p) => p.categoria_id === category.id);
}

export async function getAllProducts() {
  return [...MOCK_PRODUCTS];
}

export async function getPromos() {
  return MOCK_PRODUCTS.filter((p) => p.categoria_id === 2);
}

export async function createDemoOrder(orderPayload) {
  const orders = readDemoOrders();
  const nextId = Math.floor(1000 + Math.random() * 9000);
  const newOrder = {
    id: nextId,
    fecha: new Date().toISOString(),
    estado: 'pendiente',
    ...orderPayload,
  };
  orders[String(nextId)] = newOrder;
  writeDemoOrders(orders);

  try {
    localStorage.setItem(LAST_ORDER_KEY, String(nextId));
  } catch {
    // ignore
  }

  return newOrder;
}

export async function getDemoOrder(id) {
  const orders = readDemoOrders();
  return orders[String(id)] || null;
}

export async function updateDemoOrder(id, patch) {
  const orders = readDemoOrders();
  const existing = orders[String(id)];
  if (!existing) return null;

  const updated = {
    ...existing,
    ...patch,
    detalles: {
      ...existing.detalles,
      ...(patch.detalles || {}),
    },
  };
  orders[String(id)] = updated;
  writeDemoOrders(orders);
  return updated;
}

export function getLastDemoOrderId() {
  try {
    return localStorage.getItem(LAST_ORDER_KEY);
  } catch {
    return null;
  }
}
