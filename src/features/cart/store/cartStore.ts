import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {CartItem, Product, ProductVariant} from '@core/types';

type CartState = {
  items: CartItem[];
  couponCode: string | null;
  addItem: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string | null) => void;
  getItemCount: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,

      addItem: (product, variant, quantity = 1) => {
        const existing = get().items.find(
          i => i.productId === product.id && i.variantId === variant?.id,
        );
        if (existing) {
          set({
            items: get().items.map(i =>
              i.id === existing.id
                ? {...i, quantity: i.quantity + quantity}
                : i,
            ),
          });
        } else {
          const item: CartItem = {
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            productId: product.id,
            product,
            variantId: variant?.id,
            variantName: variant?.name,
            quantity,
            price: variant?.price ?? product.price,
          };
          set({items: [...get().items, item]});
        }
      },

      removeItem: id => set({items: get().items.filter(i => i.id !== id)}),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({items: get().items.filter(i => i.id !== id)});
        } else {
          set({
            items: get().items.map(i =>
              i.id === id ? {...i, quantity} : i,
            ),
          });
        }
      },

      clearCart: () => set({items: [], couponCode: null}),
      applyCoupon: code => set({couponCode: code}),
      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: 'vendora-cart',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
    },
  ),
);
