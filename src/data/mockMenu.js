// Catálogo real relevado de @malditashamburguesas (Instagram Highlights: MENU y COMBOS)
// Estructura compatible con el futuro esquema de Neon PostgreSQL (categorias, productos).

export const MOCK_CATEGORIES = [
  {
    id: 1,
    nombre: 'Hamburguesas',
    slug: 'hamburguesas',
    descripcion: 'Todos los combos incluyen hamburguesa a elección + papas fritas.',
    imagen_bg:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
    activa: true,
    orden: 1,
  },
  {
    id: 2,
    nombre: 'Promos Imperdibles',
    slug: 'promos',
    descripcion: 'Combos pensados para compartir o matar el antojo con todo.',
    imagen_bg:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1000&q=80',
    activa: true,
    orden: 2,
  },
  {
    id: 3,
    nombre: 'Bandeja de Papas',
    slug: 'papas',
    descripcion: 'Crocantes, bien cargadas con cheddar fundido y bacon.',
    imagen_bg:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=80',
    activa: true,
    orden: 3,
  },
  {
    id: 4,
    nombre: 'Milanesas & Milapizza',
    slug: 'milanesas',
    descripcion: 'Sánguches gigantes de milanesa y nuestra Milapizza para 3-4 personas.',
    imagen_bg:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1000&q=80',
    activa: true,
    orden: 4,
  },
  {
    id: 5,
    nombre: 'Tortillas & Más',
    slug: 'tortillas',
    descripcion: 'Tortillas rellenas caseras y clásicos de la cocina.',
    imagen_bg:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80',
    activa: true,
    orden: 5,
  },
];

export const MOCK_PRODUCTS = [
  // ============================================
  // 1. HAMBURGUESAS (Todas incluyen papas fritas)
  // ============================================
  {
    id: 101,
    categoria_id: 1,
    nombre: 'Maldita Clásica',
    descripcion: 'Carne, cheddar y salsa especial c/fritas.',
    precio: 10000,
    badge: 'Más pedida',
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 10000 },
      { label: 'Doble', precio: 12000 },
      { label: 'Triple', precio: 14000 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 102,
    categoria_id: 1,
    nombre: 'Clásica',
    descripcion: 'Carne y cheddar c/fritas.',
    precio: 10000,
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 10000 },
      { label: 'Doble', precio: 12000 },
      { label: 'Triple', precio: 14000 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 103,
    categoria_id: 1,
    nombre: 'Cuarto de Libra',
    descripcion: 'Carne, cheddar, cebolla, ketchup y mostaza c/fritas.',
    precio: 10500,
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 10500 },
      { label: 'Doble', precio: 12500 },
      { label: 'Triple', precio: 13500 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 104,
    categoria_id: 1,
    nombre: 'Real',
    descripcion: 'Carne, jamón, queso, huevo frito, lechuga y tomate c/fritas.',
    precio: 11500,
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 11500 },
      { label: 'Doble', precio: 13500 },
      { label: 'Triple', precio: 15500 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 105,
    categoria_id: 1,
    nombre: 'La Tentación',
    descripcion: 'Carne, cheddar y panceta c/fritas.',
    precio: 12000,
    badge: 'Top',
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 12000 },
      { label: 'Doble', precio: 14000 },
      { label: 'Triple', precio: 16000 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 106,
    categoria_id: 1,
    nombre: 'La Diabla',
    descripcion: 'Carne, cheddar, cebolla y salsa picante c/fritas.',
    precio: 12000,
    badge: 'Picante 🔥',
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 12000 },
      { label: 'Doble', precio: 14000 },
      { label: 'Triple', precio: 16000 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 107,
    categoria_id: 1,
    nombre: 'Maldita Adicción',
    descripcion: 'Carne, cheddar, panceta y cebolla caramelizada c/fritas.',
    precio: 12500,
    badge: 'Favorita',
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 12500 },
      { label: 'Doble', precio: 14500 },
      { label: 'Triple', precio: 16500 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 108,
    categoria_id: 1,
    nombre: 'La Prohibida',
    descripcion: 'Carne, cheddar, huevo y panceta c/fritas.',
    precio: 13000,
    badge: 'Bomba 😈',
    incluyeFritas: true,
    variantes: [
      { label: 'Simple', precio: 13000 },
      { label: 'Doble', precio: 15000 },
      { label: 'Triple', precio: 17000 },
    ],
    imagen_url:
      'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },

  // ============================================
  // 2. PROMOS IMPERDIBLES
  // ============================================
  {
    id: 201,
    categoria_id: 2,
    nombre: 'Combo Real c/ fritas',
    descripcion: 'Hamburguesa Real con jamón, queso, huevo, lechuga y tomate + papas fritas.',
    precio: 8000,
    badge: 'Imperdible',
    tag: 'Para 1',
    imagen_url:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 202,
    categoria_id: 2,
    nombre: 'Combo 2 Doble Clásica c/ fritas',
    descripcion: 'Dos hamburguesas Doble Clásica con doble cheddar + papas fritas para compartir.',
    precio: 15000,
    badge: 'Promo x2',
    tag: 'Para 2',
    imagen_url:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 203,
    categoria_id: 2,
    nombre: 'Combo 2 Doble Cuarto de Libra c/ fritas',
    descripcion: 'Dos Doble Cuarto de Libra con cheddar, cebolla, ketchup y mostaza + fritas.',
    precio: 21000,
    badge: 'Promo x2',
    tag: 'Para 2',
    imagen_url:
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 204,
    categoria_id: 2,
    nombre: 'Combo 2 Triple Maldita Clásica c/ fritas',
    descripcion: 'Dos Triple Maldita Clásica con salsa especial y cheddar + papas fritas.',
    precio: 26000,
    badge: 'Bestia x2',
    tag: 'Para 2',
    imagen_url:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 205,
    categoria_id: 2,
    nombre: 'Combo 4 Dobles Clásica c/ fritas',
    descripcion: 'Cuatro hamburguesas Doble Clásica con cheddar + papas fritas. Ideal juntada.',
    precio: 27000,
    badge: 'Pack x4',
    tag: 'Para compartir',
    imagen_url:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 206,
    categoria_id: 2,
    nombre: 'Promo 2 Sánguches de Milanesa Completo c/ fritas',
    descripcion: 'Dos sánguches de milanesa completos (jamón, queso, lechuga, tomate y huevo) + fritas.',
    precio: 27000,
    badge: 'Promo x2',
    tag: 'Para 2',
    imagen_url:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },

  // ============================================
  // 3. BANDEJA DE PAPAS
  // ============================================
  {
    id: 301,
    categoria_id: 3,
    nombre: 'Solo Bandeja de Papas',
    descripcion: 'Papas fritas doradas y bien crocantes recién salidas.',
    precio: 8000,
    imagen_url:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 302,
    categoria_id: 3,
    nombre: 'Bandeja de Papas con Cheddar',
    descripcion: 'Bandeja generosa de papas fritas bañadas en salsa cheddar caliente.',
    precio: 10000,
    badge: 'Clásica',
    imagen_url:
      'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 303,
    categoria_id: 3,
    nombre: 'Bandeja de Papas con Cheddar y Bacon',
    descripcion: 'Papas fritas con abundante cheddar fundido y lluvia de bacon crocante.',
    precio: 12000,
    badge: 'Explosiva',
    imagen_url:
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },

  // ============================================
  // 4. MILANESAS & MILAPIZZA
  // ============================================
  {
    id: 401,
    categoria_id: 4,
    nombre: 'Sánguche de Milanesa Clásico',
    descripcion: 'A elección: lechuga y tomate o jamón y queso, en pan bien fresco.',
    precio: 14000,
    imagen_url:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 402,
    categoria_id: 4,
    nombre: 'Sánguche de Milanesa Maldito',
    descripcion: 'Milanesa crocante con cheddar fundido, panceta y salsa especial de la casa.',
    precio: 15000,
    badge: 'Especialidad',
    imagen_url:
      'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 403,
    categoria_id: 4,
    nombre: 'Sánguche de Milanesa Completo',
    descripcion: 'Jamón, queso, lechuga, tomate y huevo frito. Bien contundente.',
    precio: 16000,
    badge: 'Completo',
    imagen_url:
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
  {
    id: 404,
    categoria_id: 4,
    nombre: 'Milapizza',
    descripcion: 'Para 3–4 personas. Fritas, salsa, mozzarella, jamón, orégano y huevos fritos.',
    precio: 35000,
    badge: 'Para 3-4 personas',
    imagen_url:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },

  // ============================================
  // 5. TORTILLAS & MÁS
  // ============================================
  {
    id: 501,
    categoria_id: 5,
    nombre: 'Tortilla de Papa Rellena',
    descripcion: 'Tortilla casera dorada rellena de abundante jamón cocido y queso fundido.',
    precio: 13500,
    badge: 'Casera',
    imagen_url:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
    disponible: true,
  },
];
