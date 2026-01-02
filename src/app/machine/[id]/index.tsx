import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useMachineStore } from '@/store/useMachineStore';
import { Machine } from '@/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';

export default function MachineDetailScreen() {
  const { id } = useLocalSearchParams();
  const { machines } = useMachineStore();
  const [machine, setMachine] = useState<Machine | null>(null);
  const router = useRouter();
  const { user } = useAuthStore();

  useEffect(() => {
    if (id) {
      const m = machines.find((x) => x.id === id);
      setMachine(m || null);
    }
  }, [id, machines]);

  if (!machine) {
    return (
      <SafeAreaView className="flex-1 bg-industrial-900 justify-center items-center">
        <Text className="text-white">Machine not found</Text>
      </SafeAreaView>
    );
  }

  const isOperator = user?.role === 'OPERATOR';

  return (
    <SafeAreaView className="flex-1 bg-industrial-900 px-4" edges={['bottom']}>
      <Stack.Screen options={{ title: machine.name, headerBackTitle: 'Dashboard', headerStyle: { backgroundColor: '#1f2933' }, headerTintColor: '#fff' }} />
      
      <View className="py-6">
        <View className="bg-industrial-800 p-6 rounded-xl border border-industrial-700 items-center">
          <View className={`w-20 h-20 rounded-full items-center justify-center mb-4 ${
             machine.type === 'cutter' ? 'bg-blue-100' : machine.type === 'roller' ? 'bg-purple-100' : 'bg-orange-100'
          }`}>
             <FontAwesome5 
                name={machine.type === 'cutter' ? 'cut' : machine.type === 'roller' ? 'toilet-paper' : 'box'} 
                size={32} 
                color="#333" 
             />
          </View>
          <Text className="text-3xl font-bold text-white mb-1">{machine.name}</Text>
          <Text className="text-industrial-400 uppercase tracking-widest text-sm mb-4">{machine.type}</Text>
          
          <View className={`px-4 py-2 rounded-full ${
            machine.status === 'RUN' ? 'bg-green-500' : machine.status === 'IDLE' ? 'bg-yellow-500' : 'bg-red-500'
          }`}>
            <Text className="text-white font-bold">{machine.status}</Text>
          </View>
        </View>
      </View>

      <Text className="text-industrial-400 font-bold mb-4 uppercase tracking-wider text-xs px-2">Operator Actions</Text>
      
      <View className="gap-4">
        <TouchableOpacity
          disabled={!isOperator}
          className={`bg-red-600 p-6 rounded-xl flex-row items-center ${!isOperator && 'opacity-50'}`}
          onPress={() => router.push(`/machine/${machine.id}/downtime`)}
        >
          <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-4">
            <FontAwesome5 name="exclamation-triangle" size={24} color="white" />
          </View>
          <View>
            <Text className="text-xl font-bold text-white">Log Downtime</Text>
            <Text className="text-red-200">Report stop or breakdown</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!isOperator}
          className={`bg-blue-600 p-6 rounded-xl flex-row items-center ${!isOperator && 'opacity-50'}`}
          onPress={() => router.push(`/machine/${machine.id}/maintenance`)}
        >
          <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-4">
            <FontAwesome5 name="clipboard-check" size={24} color="white" />
          </View>
          <View>
            <Text className="text-xl font-bold text-white">Maintenance</Text>
            <Text className="text-blue-200">Daily checklist</Text>
          </View>
        </TouchableOpacity>
      </View>
      
      {!isOperator && (
         <Text className="text-center text-industrial-500 mt-6 italic">Read-only view for Supervisor</Text>
      )}
    </SafeAreaView>
  );
}
