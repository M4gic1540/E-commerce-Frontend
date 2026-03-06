// Datos mock para la aplicación de e-commerce

export interface Product {
  id: string;
  name: string;
  category: string;
  category_id?: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  variants?: {
    color?: string[];
    size?: string[];
  };
  featured?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
}

export interface Order {
  id: string;
  orderNumber?: string;
  customerId: string;
  customerName: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  date: string;
  shippingAddress: string;
  receipt_url?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  productCount: number;
}

// Productos Mock
export const products: Product[] = [
  {
    id: '1',
    name: 'Auriculares Inalámbricos',
    category: 'Electrónica',
    price: 79.99,
    originalPrice: 99.99,
    description: 'Auriculares inalámbricos premium con cancelación de ruido',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'],
    rating: 4.5,
    reviewCount: 128,
    stock: 45,
    variants: {
      color: ['Negro', 'Blanco', 'Azul'],
    },
    featured: true,
  },
  {
    id: '2',
    name: 'Reloj Inteligente',
    category: 'Electrónica',
    price: 199.99,
    description: 'Rastreador de fitness avanzado con monitor de ritmo cardíaco',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'],
    rating: 4.8,
    reviewCount: 256,
    stock: 32,
    featured: true,
  },
  {
    id: '3',
    name: 'Mochila para Laptop',
    category: 'Accesorios',
    price: 49.99,
    originalPrice: 69.99,
    description: 'Mochila resistente con compartimento para laptop',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'],
    rating: 4.3,
    reviewCount: 89,
    stock: 78,
  },
  {
    id: '4',
    name: 'Zapatillas para Correr',
    category: 'Deportes',
    price: 89.99,
    description: 'Zapatillas cómodas para correr en todo terreno',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'],
    rating: 4.6,
    reviewCount: 342,
    stock: 120,
    variants: {
      size: ['7', '8', '9', '10', '11', '12'],
      color: ['Negro', 'Rojo', 'Azul'],
    },
    featured: true,
  },
  {
    id: '5',
    name: 'Cafetera',
    category: 'Hogar',
    price: 129.99,
    description: 'Cafetera automática con temporizador programable',
    images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800'],
    rating: 4.4,
    reviewCount: 167,
    stock: 25,
  },
  {
    id: '6',
    name: 'Lámpara de Escritorio',
    category: 'Hogar',
    price: 39.99,
    description: 'Lámpara LED de escritorio con brillo ajustable',
    images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'],
    rating: 4.2,
    reviewCount: 93,
    stock: 156,
  },
  {
    id: '7',
    name: 'Tapete de Yoga',
    category: 'Deportes',
    price: 29.99,
    description: 'Tapete de yoga antideslizante con correa de transporte',
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800'],
    rating: 4.7,
    reviewCount: 214,
    stock: 89,
    variants: {
      color: ['Morado', 'Azul', 'Rosa', 'Negro'],
    },
  },
  {
    id: '8',
    name: 'Botella de Agua',
    category: 'Deportes',
    price: 19.99,
    description: 'Botella de agua de acero inoxidable con aislamiento térmico',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'],
    rating: 4.5,
    reviewCount: 178,
    stock: 234,
    featured: true,
  },
];

// Categorías Mock
export const categories: Category[] = [
  {
    id: '1',
    name: 'Electrónica',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    productCount: 245,
  },
  {
    id: '2',
    name: 'Deportes',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    productCount: 189,
  },
  {
    id: '3',
    name: 'Hogar',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
    productCount: 156,
  },
  {
    id: '4',
    name: 'Accesorios',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400',
    productCount: 312,
  },
];

// Clientes Mock
export const customers: Customer[] = [
  {
    id: '1',
    name: 'Juan García',
    email: 'juan.garcia@ejemplo.com',
    totalOrders: 12,
    totalSpent: 1456.88,
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'María López',
    email: 'maria.lopez@ejemplo.com',
    totalOrders: 8,
    totalSpent: 892.45,
    joinDate: '2024-02-20',
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    email: 'carlos.r@ejemplo.com',
    totalOrders: 15,
    totalSpent: 2145.67,
    joinDate: '2023-11-10',
  },
];

// Pedidos Mock
export const orders: Order[] = [
  {
    id: 'PED-001',
    customerId: '1',
    customerName: 'Juan García',
    status: 'delivered',
    items: [
      { productId: '1', productName: 'Auriculares Inalámbricos', quantity: 1, price: 79.99 },
      { productId: '3', productName: 'Mochila para Laptop', quantity: 1, price: 49.99 },
    ],
    total: 129.98,
    date: '2026-02-15',
    shippingAddress: 'Calle Principal 123, Ciudad de México, CDMX 06600',
  },
  {
    id: 'PED-002',
    customerId: '2',
    customerName: 'María López',
    status: 'shipped',
    items: [
      { productId: '2', productName: 'Reloj Inteligente', quantity: 1, price: 199.99 },
    ],
    total: 199.99,
    date: '2026-02-18',
    shippingAddress: 'Av. Reforma 456, Guadalajara, JAL 44100',
  },
  {
    id: 'PED-003',
    customerId: '3',
    customerName: 'Carlos Rodríguez',
    status: 'processing',
    items: [
      { productId: '4', productName: 'Zapatillas para Correr', quantity: 2, price: 89.99 },
      { productId: '7', productName: 'Tapete de Yoga', quantity: 1, price: 29.99 },
    ],
    total: 209.97,
    date: '2026-02-19',
    shippingAddress: 'Blvd. Independencia 789, Monterrey, NL 64000',
  },
  {
    id: 'PED-004',
    customerId: '1',
    customerName: 'Juan García',
    status: 'pending',
    items: [
      { productId: '5', productName: 'Cafetera', quantity: 1, price: 129.99 },
    ],
    total: 129.99,
    date: '2026-02-20',
    shippingAddress: 'Calle Principal 123, Ciudad de México, CDMX 06600',
  },
];

// Datos de Analítica
export const analyticsData = {
  revenue: {
    current: 45678.90,
    previous: 38456.23,
    change: 18.8,
  },
  orders: {
    current: 342,
    previous: 298,
    change: 14.8,
  },
  conversionRate: {
    current: 3.2,
    previous: 2.8,
    change: 14.3,
  },
  customers: {
    current: 1245,
    previous: 1089,
    change: 14.3,
  },
  salesByMonth: [
    { month: 'Ene', sales: 35000 },
    { month: 'Feb', sales: 42000 },
    { month: 'Mar', sales: 38000 },
    { month: 'Abr', sales: 51000 },
    { month: 'May', sales: 49000 },
    { month: 'Jun', sales: 58000 },
  ],
  topProducts: [
    { name: 'Auriculares Inalámbricos', sales: 156, revenue: 12474.44 },
    { name: 'Reloj Inteligente', sales: 132, revenue: 26398.68 },
    { name: 'Zapatillas para Correr', sales: 245, revenue: 22047.55 },
    { name: 'Tapete de Yoga', sales: 189, revenue: 5667.11 },
    { name: 'Botella de Agua', sales: 312, revenue: 6236.88 },
  ],
};
