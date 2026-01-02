import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Machine } from '@/types';
import { FontAwesome5 } from '@expo/vector-icons';
import cn from 'clsx'; // or nativewind equivalent if preferred, but manual className string is fine too

interface Props {
  machine: Machine;
  onPress: () => void;
}

const statusColors = {
  RUN: 'bg-green-500',
  IDLE: 'bg-yellow-500',
  OFF: 'bg-red-500',
};

const statusText = {
  RUN: 'Running',
  IDLE: 'Idle',
  OFF: 'Offline',
};

export function MachineCard({ machine, onPress }: Props) {
  const isRun = machine.status === 'RUN';

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-white dark:bg-industrial-800 rounded-xl p-4 mb-4 border-l-4 shadow-sm ${
        isRun ? 'border-l-green-500' : machine.status === 'IDLE' ? 'border-l-yellow-500' : 'border-l-red-500'
      }`}
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center gap-3">
          <View className={`w-10 h-10 rounded-full items-center justify-center ${
            machine.type === 'cutter' ? 'bg-blue-100' : machine.type === 'roller' ? 'bg-purple-100' : 'bg-orange-100'
          }`}>
             <FontAwesome5 
                name={machine.type === 'cutter' ? 'cut' : machine.type === 'roller' ? 'toilet-paper' : 'box'} 
                size={18} 
                color="#333" 
             />
          </View>
          <View>
            <Text className="text-lg font-bold text-gray-900 dark:text-white">{machine.name}</Text>
            <Text className="text-gray-500 text-xs uppercase font-medium">{machine.type}</Text>
          </View>
        </View>

        <View className={`px-2 py-1 rounded-md ${statusColors[machine.status]}`}>
          <Text className="text-white text-xs font-bold uppercase">
            {statusText[machine.status]}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
