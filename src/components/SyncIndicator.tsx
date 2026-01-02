import React, { useEffect, useState } from 'react';
import { View, Text, Animated } from 'react-native';
import { useSyncStore, syncService } from '@/services/syncQueue';
import * as Network from 'expo-network';
import { FontAwesome5 } from '@expo/vector-icons';

export function SyncIndicator() {
  const queue = useSyncStore((state) => state.queue);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Monitor Network
    const subscription = Network.addNetworkStateListener((state) => {
      const online = !!state.isConnected && !!state.isInternetReachable;
      setIsConnected(online);
      if (online) {
        syncService.processQueue();
      }
    });

    // Check initial state
    Network.getNetworkStateAsync().then((state) => {
       const online = !!state.isConnected && !!state.isInternetReachable;
       setIsConnected(online);
    });

    return () => {
      subscription && subscription.remove();
    };
  }, []);

  // Monitor Queue for changes (try to sync if queue added and online)
  useEffect(() => {
    if (isConnected && queue.length > 0) {
      syncService.processQueue();
    }
  }, [queue.length, isConnected]);

  if (queue.length === 0 && isConnected) return null;

  return (
    <View className={`absolute bottom-20 left-4 right-4 p-3 rounded-full flex-row items-center justify-between shadow-lg opacity-90 ${
      !isConnected ? 'bg-red-600' : 'bg-blue-600'
    }`}>
      <View className="flex-row items-center">
        <FontAwesome5 name={!isConnected ? 'wifi-slash' : 'sync'} size={14} color="white" />
        <Text className="text-white font-bold ml-3 text-xs">
          {!isConnected ? 'Offline Mode' : 'Syncing Data...'}
        </Text>
      </View>
      <View className="bg-white/20 px-2 py-1 rounded-full">
         <Text className="text-white text-xs font-bold">{queue.length} Pending</Text>
      </View>
    </View>
  );
}
