import { create } from 'zustand';
import { TOKEN_KEY, REFRESH_TOKEN_KEY } from '@/constants';
import { authService } from '@/services/auth';
import type { AppUser } from '@/types';

interface AuthState {
  token: string | null;
  user: AppUser | null;
  permissions: string[];
  initialized: boolean;
  setToken: (token: string, refreshToken?: string) => void;
  setUser: (user: AppUser) => void;
  logout: () => void;
  hasPermission: (code: string) => boolean;
  init: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY),
  user: null,
  permissions: [],
  initialized: false,

  setToken: (token, refreshToken) => {
    localStorage.setItem(TOKEN_KEY, token);
    if (refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    }
    set({ token });
  },

  setUser: (user) => {
    set({ user, permissions: user.permissions });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    set({ token: null, user: null, permissions: [] });
    window.location.href = '/login';
  },

  hasPermission: (code) => {
    return get().permissions.includes(code);
  },

  init: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ initialized: true });
      return;
    }
    try {
      const res = await authService.getProfile();
      if (res.code === 0 && res.data) {
        set({ user: res.data, permissions: res.data.permissions, initialized: true });
      } else {
        localStorage.removeItem(TOKEN_KEY);
        set({ token: null, initialized: true });
      }
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      set({ token: null, initialized: true });
    }
  },
}));
