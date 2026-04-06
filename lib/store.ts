import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Vendor, Product, CartItem, Order, MOCK_USERS, MOCK_VENDORS, MOCK_PRODUCTS } from './mock-data';

interface AuthState {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null, // Start logged out
      login: (email) => {
        const user = MOCK_USERS.find(u => u.email === email);
        if (user) set({ user });
      },
      logout: () => set({ user: null }),
    }),
    { name: 'marketnova-auth' }
  )
);

interface DataState {
  products: Product[];
  vendors: Vendor[];
  orders: Order[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      products: MOCK_PRODUCTS,
      vendors: MOCK_VENDORS,
      orders: [],
      addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
      updateProduct: (id, updates) => set((state) => ({
        products: state.products.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(p => p.id !== id)
      })),
      addOrder: (order) => set((state) => ({ orders: [...state.orders, order] })),
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
      })),
    }),
    { name: 'marketnova-data' }
  )
);

interface CartState {
  items: CartItem[];
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (productId, quantity = 1) => set((state) => {
        const existing = state.items.find(i => i.productId === productId);
        if (existing) {
          return {
            items: state.items.map(i => i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i)
          };
        }
        return { items: [...state.items, { productId, quantity }] };
      }),
      removeItem: (productId) => set((state) => ({
        items: state.items.filter(i => i.productId !== productId)
      })),
      updateQuantity: (productId, quantity) => set((state) => ({
        items: state.items.map(i => i.productId === productId ? { ...i, quantity } : i)
      })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'marketnova-cart' }
  )
);

interface WishlistState {
  items: string[]; // array of product IDs
  toggleItem: (productId: string) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggleItem: (productId) => set((state) => ({
        items: state.items.includes(productId) 
          ? state.items.filter(id => id !== productId)
          : [...state.items, productId]
      })),
    }),
    { name: 'marketnova-wishlist' }
  )
);
