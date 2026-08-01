import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type WishlistState = {
  ids: string[];
  toggle: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clear: () => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: productId => {
        const current = get().ids;
        set({
          ids: current.includes(productId)
            ? current.filter(id => id !== productId)
            : [...current, productId],
        });
      },
      isInWishlist: productId => get().ids.includes(productId),
      clear: () => set({ids: []}),
    }),
    {
      name: 'vendora-wishlist',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
