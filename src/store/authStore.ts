import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@shecan/auth';

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  token: string | null;
  isLoading: boolean;
  hasOnboarded: boolean;
  login: (userId: string, persist?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  setToken: (token: string | null) => Promise<void>;
  setLoading: (loading: boolean) => void;
  completeOnboarding: () => Promise<void>;
  init: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  userId: null,
  token: null,
  isLoading: true,
  hasOnboarded: false,

  init: async () => {
    try {
      const raw = await AsyncStorage.getItem(AUTH_KEY);
      if (raw) {
        const { userId, hasOnboarded, token } = JSON.parse(raw);
        set({ isAuthenticated: true, userId, hasOnboarded, token: token ?? null, isLoading: false });
        return;
      }
    } catch {}
    set({ isLoading: false });
  },

  login: async (userId, persist = true) => {
    set({ isAuthenticated: true, userId, isLoading: false });
    if (persist) {
      const { token } = get();
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ userId, hasOnboarded: false, token }));
    }
  },

  logout: async () => {
    set({ isAuthenticated: false, userId: null, token: null, hasOnboarded: false });
    await AsyncStorage.removeItem(AUTH_KEY);
  },

  setToken: async (token) => {
    set({ token });
    const { userId, hasOnboarded } = get();
    if (userId) {
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ userId, hasOnboarded, token }));
    }
  },

  setLoading: (loading) => set({ isLoading: loading }),

  completeOnboarding: async () => {
    set({ hasOnboarded: true });
    const { userId, token } = get();
    if (userId) {
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify({ userId, hasOnboarded: true, token }));
    }
  },
}));
