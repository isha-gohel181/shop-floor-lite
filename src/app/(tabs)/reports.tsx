import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/useAuthStore';
import { useMachineStore } from '@/store/useMachineStore';
import { FontAwesome5 } from '@expo/vector-icons';

export default function ReportsScreen() {
  const { user } = useAuthStore();
  const { machines } = useMachineStore();

  const totalMachines = machines.length;
  const runningMachines = machines.filter(m => m.status === 'RUN').length;
  const utilization = Math.round((runningMachines / totalMachines) * 100);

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
        <Text className="text-2xl font-bold text-white">Shift Report</Text>
        <Text className="text-industrial-300">Key Performance Indicators</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <View className="flex-row flex-wrap justify-between">
          <View className="w-[48%] bg-industrial-800 p-4 rounded-xl mb-4">
            <Text className="text-industrial-400 text-sm mb-1">Utilization</Text>
            <Text className="text-white text-3xl font-bold">{utilization}%</Text>
            <Text className="text-xs text-green-400 mt-1">↑ 5% vs last shift</Text>
          </View>
          
          <View className="w-[48%] bg-industrial-800 p-4 rounded-xl mb-4">
             <Text className="text-industrial-400 text-sm mb-1">Downtime</Text>
             <Text className="text-white text-3xl font-bold text-red-400">45m</Text>
             <Text className="text-xs text-industrial-500 mt-1">Top: Tooling</Text>
          </View>

          <View className="w-full bg-industrial-800 p-4 rounded-xl mb-4">
            <Text className="text-white text-lg font-bold mb-3">Machine Status</Text>
            {machines.map(m => (
              <View key={m.id} className="flex-row justify-between py-2 border-b border-industrial-700 last:border-0">
                <Text className="text-industrial-300">{m.name}</Text>
                <Text className={`font-bold ${m.status === 'RUN' ? 'text-green-500' : 'text-red-500'}`}>{m.status}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
