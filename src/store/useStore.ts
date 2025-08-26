import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, FilterOptions } from '../types';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

interface FilterStore {
  filters: FilterOptions;
  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
}

interface WishlistStore {
  items: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

interface CompareStore {
  items: string[]; // product ids
  add: (productId: string) => void; // respects max of 3
  remove: (productId: string) => void;
  toggle: (productId: string) => void;
  clear: () => void;
  isInCompare: (productId: string) => boolean;
  getCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product: Product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.product.id === product.id);
          if (existingItem) {
            return {
              items: state.items.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            };
          }
          return {
            items: [...state.items, { id: `${product.id}-${Date.now()}`, product, quantity }]
          };
        });
      },
      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter(item => item.product.id !== productId)
        }));
      },
      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          )
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      getTotalPrice: () => get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    }),
    {
      name: 'cart-storage'
    }
  )
);

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      filters: {
        priceRange: [0, 2000],
        brands: [],
        rating: 0,
        sortBy: 'newest'
      },
      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
      })),
      resetFilters: () => set({
        filters: {
          priceRange: [0, 2000],
          brands: [],
          rating: 0,
          sortBy: 'newest'
        }
      })
    }),
    {
      name: 'filter-storage'
    }
  )
);

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId: string) => {
        set((state) => ({
          items: state.items.includes(productId) ? state.items : [...state.items, productId]
        }));
      },
      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter(id => id !== productId)
        }));
      },
      isInWishlist: (productId: string) => get().items.includes(productId)
    }),
    {
      name: 'wishlist-storage'
    }
  )
);

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (productId: string) => {
        set((state) => {
          if (state.items.includes(productId)) return state;
          // enforce max of 3
          if (state.items.length >= 3) return state;
          return { items: [...state.items, productId] };
        });
      },
      remove: (productId: string) => {
        set((state) => ({ items: state.items.filter(id => id !== productId) }));
      },
      toggle: (productId: string) => {
        const { items } = get();
        if (items.includes(productId)) {
          set({ items: items.filter(id => id !== productId) });
        } else {
          if (items.length >= 3) return; // ignore if full
          set({ items: [...items, productId] });
        }
      },
      clear: () => set({ items: [] }),
      isInCompare: (productId: string) => get().items.includes(productId),
      getCount: () => get().items.length,
    }),
    {
      name: 'compare-storage'
    }
  )
);
