import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import * as Network from 'expo-network';

export type ActionType = 'DOWNTIME_LOG' | 'MAINTENANCE_COMPLETE' | 'ALERT_ACK';

export interface QueueItem {
  id: string;
  type: ActionType;
  payload: any;
  createdAt: number;
  retryCount: number;
}

interface SyncStore {
  queue: QueueItem[];
  addToQueue: (type: ActionType, payload: any) => void;
  removeFromQueue: (id: string) => void;
  clearQueue: () => void;
}

export const useSyncStore = create<SyncStore>()(
  persist(
    (set, get) => ({
      queue: [],
      addToQueue: (type, payload) => {
        const item: QueueItem = {
          id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          type,
          payload,
          createdAt: Date.now(),
          retryCount: 0,
        };
        set((state) => ({ queue: [...state.queue, item] }));
      },
      removeFromQueue: (id) => {
        set((state) => ({ queue: state.queue.filter((i) => i.id !== id) }));
      },
      clearQueue: () => set({ queue: [] }),
    }),
    {
      name: 'sync-queue-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Mock API Call
const mockApiCall = async (item: QueueItem): Promise<boolean> => {
  console.log(`[Sync] Processing ${item.type}`, item.payload);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Random failure chance for testing (optional, keeping it reliable for now)
  return true; 
};

export const syncService = {
  processQueue: async () => {
    const networkState = await Network.getNetworkStateAsync();
    if (!networkState.isConnected) {
      console.log('[Sync] Offline. Skipping sync.');
      return;
    }

    const { queue, removeFromQueue } = useSyncStore.getState();
    if (queue.length === 0) return;

    console.log(`[Sync] Processing ${queue.length} items...`);

    for (const item of queue) {
      try {
        const success = await mockApiCall(item);
        if (success) {
          removeFromQueue(item.id);
          console.log(`[Sync] Item ${item.id} synced successfully.`);
        }
      } catch (error) {
        console.error(`[Sync] Failed to sync item ${item.id}`, error);
      }
    }
  }
};
