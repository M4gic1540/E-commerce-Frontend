import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Product } from '../data/mockData';
import { useAuth } from './AuthContext';
import { cartApi } from '../services/api';

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  cartItemId?: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, options?: { color?: string; size?: string }) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const cart = await cartApi.get();
      setItems(
        cart.items.map((item) => ({
          id: item.product.id,
          name: item.product.name,
          category: '',
          price: item.product.price,
          originalPrice: item.product.original_price,
          description: '',
          images: item.product.images || [],
          rating: 0,
          reviewCount: 0,
          stock: item.product.stock,
          quantity: item.quantity,
          cartItemId: item.id,
        })),
      );
    } catch {
      // silently fail
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (authLoading) return;
    if (isAuthenticated) {
      fetchCart();
    } else {
      setItems([]);
    }
  }, [isAuthenticated, authLoading, fetchCart]);

  const addToCart = async (
    product: Product,
    quantity = 1,
    options?: { color?: string; size?: string },
  ) => {
    if (isAuthenticated) {
      await cartApi.addItem(product.id, quantity);
      await fetchCart();
    } else {
      setItems((prev) => {
        const existing = prev.find(
          (item) =>
            item.id === product.id &&
            item.selectedColor === options?.color &&
            item.selectedSize === options?.size,
        );
        if (existing) {
          return prev.map((item) =>
            item.id === product.id &&
            item.selectedColor === options?.color &&
            item.selectedSize === options?.size
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prev,
          {
            ...product,
            quantity,
            selectedColor: options?.color,
            selectedSize: options?.size,
          },
        ];
      });
    }
  };

  const removeFromCart = async (productId: string) => {
    if (isAuthenticated) {
      const item = items.find((i) => i.id === productId);
      if (item?.cartItemId) {
        await cartApi.removeItem(item.cartItemId);
        await fetchCart();
      }
    } else {
      setItems((prev) => prev.filter((item) => item.id !== productId));
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }
    if (isAuthenticated) {
      const item = items.find((i) => i.id === productId);
      if (item?.cartItemId) {
        await cartApi.updateQuantity(item.cartItemId, quantity);
        await fetchCart();
      }
    } else {
      setItems((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity } : item)),
      );
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      await cartApi.clear();
    }
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
