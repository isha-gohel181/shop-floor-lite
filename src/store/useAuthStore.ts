import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Role } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  setRole: (role: Role) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string) => {
        // Mock Login Logic
        const mockUser: User = {
          email,
          token: `mock-jwt-${Date.now()}`,
          tenantId: 'tenant-001',
        };
        set({ user: mockUser, isAuthenticated: true });
      },
      setRole: (role: Role) => {
        set((state) => {
          if (!state.user) return state;
          return { user: { ...state.user, role } };
        });
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
