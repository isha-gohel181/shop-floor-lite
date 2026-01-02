import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Machine, MachineStatus } from '../types';
import { MACHINES } from '../constants/data';

interface MachineState {
  machines: Machine[];
  updateStatus: (id: string, status: MachineStatus) => void;
  reset: () => void;
}

export const useMachineStore = create<MachineState>()(
  persist(
    (set) => ({
      machines: MACHINES,
      updateStatus: (id, status) =>
        set((state) => ({
          machines: state.machines.map((m) =>
            m.id === id ? { ...m, status } : m
          ),
        })),
      reset: () => set({ machines: MACHINES }),
    }),
    {
      name: 'machine-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
