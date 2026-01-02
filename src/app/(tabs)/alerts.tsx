import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert as RNAlert } from 'react-native';
import { useAuthStore } from '@/store/useAuthStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Alert } from '@/types';
import { FontAwesome5 } from '@expo/vector-icons';

// Mock Alert Data generator
const generateMockAlerts = (): Alert[] => [
  {
    id: 'A-1',
    message: 'High temperature on Cutter 1',
    severity: 'WARNING',
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    acknowledged: false,
    cleared: false,
    tenantId: 'tenant-001',
  },
  {
    id: 'A-2',
    message: 'Emergency Stop: Packer West',
    severity: 'CRITICAL',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    acknowledged: false,
    cleared: false,
    tenantId: 'tenant-001',
  }
];

export default function AlertsScreen() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    // Basic Role Protection
    // Note: Better handled in layout or via middleware-like structure
    // But for this prototype, this serves to notify the user.
    if (user?.role !== 'SUPERVISOR') {
      // Just render empty or access denied msg in return
    } else {
      setAlerts(generateMockAlerts());
    }
  }, [user]);

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(a => 
      a.id === id ? { ...a, acknowledged: true, acknowledgedBy: user?.email, acknowledgedAt: new Date().toISOString() } : a
    ));
    RNAlert.alert("Success", "Alert Acknowledged");
  };

  if (user?.role !== 'SUPERVISOR') {
    return (
      <SafeAreaView className="flex-1 bg-industrial-900 justify-center items-center p-6">
        <FontAwesome5 name="lock" size={48} color="#7b8794" />
        <Text className="text-white text-xl font-bold mt-4">Access Denied</Text>
        <Text className="text-industrial-400 text-center mt-2">
          This module is restricted to Supervisors only.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-industrial-900 px-4" edges={['top']}>
      <View className="py-4">
        <Text className="text-2xl font-bold text-white">Active Alerts</Text>
        <Text className="text-industrial-300">Live feed of production issues</Text>
      </View>

      <FlatList
        data={alerts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className={`bg-industrial-800 p-4 rounded-xl mb-3 border-l-4 ${
            item.severity === 'CRITICAL' ? 'border-red-500' : 'border-yellow-500'
          }`}>
            <View className="flex-row justify-between">
              <Text className="text-white font-bold text-lg flex-1">{item.message}</Text>
              {!item.acknowledged && (
                <View className="bg-red-500/20 px-2 py-1 rounded">
                  <Text className="text-red-400 text-xs font-bold">NEW</Text>
                </View>
              )}
            </View>
            <Text className="text-industrial-400 text-xs mt-1">
              {new Date(item.createdAt).toLocaleTimeString()}
            </Text>
            
            {!item.acknowledged ? (
              <TouchableOpacity 
                className="mt-3 bg-white/10 p-2 rounded items-center"
                onPress={() => acknowledgeAlert(item.id)}
              >
                <Text className="text-white font-medium">Acknowledge</Text>
              </TouchableOpacity>
            ) : (
               <View className="mt-3 flex-row items-center">
                 <FontAwesome5 name="check-circle" size={14} color="#4ade80" />
                 <Text className="text-green-400 text-sm ml-2">Acknowledged</Text>
               </View>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}
