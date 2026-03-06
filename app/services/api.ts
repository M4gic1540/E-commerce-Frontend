// ── API Client para el backend NestJS ──────────────────────

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

// ── Token Management ──────────────────────────────────────

export function getAccessToken(): string | null {
  return localStorage.getItem('access_token');
}

export function setTokens(access: string, refresh: string) {
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
}

export function clearTokens() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

function getRefreshToken(): string | null {
  return localStorage.getItem('refresh_token');
}

// ── Fetch Wrapper ──────────────────────────────────────

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response = await fetch(`${API_BASE}${path}`, { ...options, headers });

  // Auto-refresh on 401
  if (response.status === 401 && token) {
    const refresh = getRefreshToken();
    if (refresh) {
      try {
        const refreshRes = await fetch(`${API_BASE}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refresh }),
        });
        if (refreshRes.ok) {
          const data = await refreshRes.json();
          setTokens(data.session.access_token, data.session.refresh_token);
          headers['Authorization'] = `Bearer ${data.session.access_token}`;
          response = await fetch(`${API_BASE}${path}`, { ...options, headers });
        } else {
          clearTokens();
          throw new ApiError(401, 'Sesión expirada');
        }
      } catch (e) {
        if (e instanceof ApiError) throw e;
        clearTokens();
        throw new ApiError(401, 'Sesión expirada');
      }
    } else {
      throw new ApiError(401, 'No autorizado');
    }
  }

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errBody.message || `Error ${response.status}`);
  }

  if (response.status === 204) return {} as T;
  const text = await response.text();
  return text ? JSON.parse(text) : ({} as T);
}

// ── Type Mappers ──────────────────────────────────────

import type { Product, Category, Order, Customer } from '../data/mockData';

interface BackendProduct {
  id: string;
  name: string;
  category_id: string;
  price: number;
  original_price?: number;
  description: string;
  images: string[];
  rating: number;
  review_count: number;
  stock: number;
  variants?: Record<string, string[]>;
  featured: boolean;
  created_at: string;
  categories?: { name: string };
}

interface BackendCategory {
  id: string;
  name: string;
  image?: string;
  product_count: number;
}

interface BackendOrder {
  id: string;
  order_number: string;
  customer_id: string;
  status: string;
  total: number;
  shipping_address: any;
  shipping_method: string;
  payment_method: string;
  created_at: string;
  receipt_url?: string;
  order_items?: Array<{
    product_id: string;
    product_name: string;
    quantity: number;
    price: number;
  }>;
  customers?: { name: string; email: string };
}

interface BackendCustomer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role?: string;
  created_at: string;
}

export function mapProduct(p: BackendProduct): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.categories?.name || '',
    category_id: p.category_id,
    price: p.price,
    originalPrice: p.original_price ?? undefined,
    description: p.description,
    images: p.images || [],
    rating: p.rating || 0,
    reviewCount: p.review_count || 0,
    stock: p.stock || 0,
    variants: p.variants as Product['variants'],
    featured: p.featured,
  };
}

export function mapCategory(c: BackendCategory): Category {
  return {
    id: c.id,
    name: c.name,
    image: c.image || '',
    productCount: c.product_count || 0,
  };
}

export function mapOrder(o: BackendOrder): Order {
  const addr = o.shipping_address;
  const addressStr =
    typeof addr === 'string'
      ? addr
      : addr
        ? `${addr.address || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.zip_code || ''}`
        : '';

  return {
    id: o.id,
    orderNumber: o.order_number,
    customerId: o.customer_id,
    customerName: o.customers?.name || '',
    status: o.status as Order['status'],
    items: (o.order_items || []).map((item) => ({
      productId: item.product_id,
      productName: item.product_name,
      quantity: item.quantity,
      price: item.price,
    })),
    total: o.total,
    date: o.created_at,
    shippingAddress: addressStr,
    receipt_url: o.receipt_url,
  };
}

export function mapCustomer(
  c: BackendCustomer,
  stats?: { total_orders: number; total_spent: number },
): Customer {
  return {
    id: c.id,
    name: c.name,
    email: c.email,
    avatar: c.avatar,
    phone: c.phone,
    totalOrders: stats?.total_orders || 0,
    totalSpent: stats?.total_spent || 0,
    joinDate: c.created_at,
  };
}

// ── Paginated Result ──────────────────────────────────────

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── Auth API ──────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

export const authApi = {
  async register(name: string, email: string, password: string) {
    const res = await apiFetch<{ user: AuthUser; session: { access_token: string; refresh_token: string } | null }>(
      '/auth/register',
      { method: 'POST', body: JSON.stringify({ name, email, password }) },
    );
    if (res.session) {
      setTokens(res.session.access_token, res.session.refresh_token);
    }
    return res;
  },

  async login(email: string, password: string) {
    const res = await apiFetch<{ user: AuthUser; session: { access_token: string; refresh_token: string } }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify({ email, password }) },
    );
    setTokens(res.session.access_token, res.session.refresh_token);
    return res;
  },

  async logout() {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } finally {
      clearTokens();
    }
  },

  async getProfile() {
    return apiFetch<BackendCustomer>('/auth/profile');
  },

  async updateProfile(id: string, data: { name?: string; phone?: string }) {
    return apiFetch<BackendCustomer>(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

// ── Products API ──────────────────────────────────────

export interface ProductQuery {
  page?: number;
  limit?: number;
  category_id?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  featured?: boolean;
  sort?: string;
}

const SORT_MAP: Record<string, string> = {
  featured: '',
  'price-asc': 'price_asc',
  'price-desc': 'price_desc',
  rating: 'rating',
  newest: 'newest',
};

export const productsApi = {
  async findAll(query: ProductQuery = {}): Promise<PaginatedResult<Product>> {
    const params = new URLSearchParams();
    if (query.page) params.set('page', String(query.page));
    if (query.limit) params.set('limit', String(query.limit));
    if (query.category_id) params.set('category_id', query.category_id);
    if (query.search) params.set('search', query.search);
    if (query.min_price !== undefined && query.min_price > 0) params.set('min_price', String(query.min_price));
    if (query.max_price !== undefined && query.max_price < 500) params.set('max_price', String(query.max_price));
    if (query.min_rating !== undefined) params.set('min_rating', String(query.min_rating));
    if (query.featured !== undefined) params.set('featured', String(query.featured));
    if (query.sort && SORT_MAP[query.sort]) params.set('sort', SORT_MAP[query.sort]);

    const qs = params.toString();
    const res = await apiFetch<PaginatedResult<BackendProduct>>(`/products${qs ? `?${qs}` : ''}`);
    return { ...res, data: res.data.map(mapProduct) };
  },

  async findFeatured(): Promise<Product[]> {
    const data = await apiFetch<BackendProduct[]>('/products/featured');
    return data.map(mapProduct);
  },

  async findOne(id: string): Promise<Product> {
    const data = await apiFetch<BackendProduct>(`/products/${id}`);
    return mapProduct(data);
  },

  async create(product: {
    name: string;
    category_id: string;
    price: number;
    original_price?: number;
    description: string;
    images: string[];
    stock?: number;
    variants?: Record<string, string[]>;
    featured?: boolean;
  }): Promise<Product> {
    const data = await apiFetch<BackendProduct>('/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
    return mapProduct(data);
  },

  async update(
    id: string,
    product: Partial<{
      name: string;
      category_id: string;
      price: number;
      original_price: number;
      description: string;
      images: string[];
      stock: number;
      variants: Record<string, string[]>;
      featured: boolean;
    }>,
  ): Promise<Product> {
    const data = await apiFetch<BackendProduct>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
    return mapProduct(data);
  },

  async remove(id: string) {
    return apiFetch<{ message: string }>(`/products/${id}`, { method: 'DELETE' });
  },
};

// ── Categories API ──────────────────────────────────────

export const categoriesApi = {
  async findAll(): Promise<Category[]> {
    const data = await apiFetch<BackendCategory[]>('/categories');
    return data.map(mapCategory);
  },
};

// ── Cart API ──────────────────────────────────────

export interface CartItemResponse {
  id: string;
  product_id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    original_price?: number;
    images: string[];
    stock: number;
  };
}

export interface CartResponse {
  items: CartItemResponse[];
  total_items: number;
  total_price: number;
}

export const cartApi = {
  async get(): Promise<CartResponse> {
    return apiFetch<CartResponse>('/cart');
  },

  async addItem(productId: string, quantity: number) {
    return apiFetch('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, quantity }),
    });
  },

  async updateQuantity(itemId: string, quantity: number) {
    return apiFetch(`/cart/items/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  async removeItem(itemId: string) {
    return apiFetch(`/cart/items/${itemId}`, { method: 'DELETE' });
  },

  async clear() {
    return apiFetch('/cart', { method: 'DELETE' });
  },
};

// ── Orders API ──────────────────────────────────────

export const ordersApi = {
  async findAll(
    query: { page?: number; limit?: number; status?: string } = {},
  ): Promise<PaginatedResult<Order>> {
    const params = new URLSearchParams();
    if (query.page) params.set('page', String(query.page));
    if (query.limit) params.set('limit', String(query.limit));
    if (query.status) params.set('status', query.status);
    const qs = params.toString();
    const res = await apiFetch<PaginatedResult<BackendOrder>>(`/orders${qs ? `?${qs}` : ''}`);
    return { ...res, data: res.data.map(mapOrder) };
  },

  async findMyOrders(
    query: { page?: number; limit?: number } = {},
  ): Promise<PaginatedResult<Order>> {
    const params = new URLSearchParams();
    if (query.page) params.set('page', String(query.page));
    if (query.limit) params.set('limit', String(query.limit));
    const qs = params.toString();
    const res = await apiFetch<PaginatedResult<BackendOrder>>(`/orders/my-orders${qs ? `?${qs}` : ''}`);
    return { ...res, data: res.data.map(mapOrder) };
  },

  async create(order: {
    items: Array<{ product_id: string; quantity: number }>;
    shipping_address: {
      first_name: string;
      last_name: string;
      address: string;
      apartment?: string;
      city: string;
      state: string;
      zip_code: string;
      country: string;
      phone?: string;
    };
    shipping_method?: string;
    payment_method?: string;
  }) {
    return apiFetch<any>('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    });
  },

  async updateStatus(id: string, status: string) {
    return apiFetch(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  async cancel(id: string) {
    return apiFetch(`/orders/${id}/cancel`, { method: 'POST' });
  },

  async getReceipt(id: string): Promise<{ receipt_url: string }> {
    return apiFetch<{ receipt_url: string }>(`/orders/${id}/receipt`);
  },
};

// ── Analytics API ──────────────────────────────────────

export interface AnalyticsData {
  revenue: { current: number; previous: number; change: number };
  orders: {
    current: number;
    previous: number;
    change: number;
    by_status: Record<string, number>;
  };
  customers: { total: number };
  products: {
    total: number;
    low_stock: Array<{ id: string; name: string; stock: number }>;
  };
  sales_by_month: Array<{ month: string; sales: number }>;
  top_products: Array<{ name: string; sales: number; revenue: number }>;
}

export const analyticsApi = {
  async getDashboard(): Promise<AnalyticsData> {
    return apiFetch<AnalyticsData>('/analytics/dashboard');
  },
};
