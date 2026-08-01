import {create} from 'zustand';
import type {User} from '@core/types';
import {clearTokens, getTokens, setTokens} from '@core/storage/secureStorage';
import {mockUser} from '@data/mockData';

type AuthState = {
  isAuthenticated: boolean;
  isHydrated: boolean;
  user: User | null;
  token: string | null;
  login: (user: User, token: string, refreshToken?: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>(set => ({
  isAuthenticated: false,
  isHydrated: false,
  user: null,
  token: null,

  login: async (user, token, refreshToken = 'mock-refresh-token') => {
    await setTokens({accessToken: token, refreshToken});
    set({isAuthenticated: true, user, token});
  },

  logout: async () => {
    await clearTokens();
    set({isAuthenticated: false, user: null, token: null});
  },

  setUser: user => set({user}),

  hydrate: async () => {
    try {
      const tokens = await getTokens();
      if (tokens?.accessToken) {
        set({
          isAuthenticated: true,
          token: tokens.accessToken,
          user: mockUser,
          isHydrated: true,
        });
      } else {
        set({isHydrated: true});
      }
    } catch {
      set({isHydrated: true});
    }
  },
}));