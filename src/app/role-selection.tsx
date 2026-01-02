import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Role } from '@/types';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const { setRole, user } = useAuthStore();

  const handleSelectRole = (role: Role) => {
    setRole(role);
    router.replace('/(tabs)/dashboard');
  };

  return (
    <SafeAreaView className="flex-1 bg-industrial-900 justify-center items-center p-6">
      <View className="w-full max-w-sm">
        <Text className="text-2xl font-bold text-white mb-2 text-center">Select Your Role</Text>
        <Text className="text-industrial-300 mb-8 text-center">
          Welcome, {user?.email}. Please select your workspace.
        </Text>

        <TouchableOpacity
          className="w-full bg-industrial-800 p-6 rounded-xl border border-industrial-600 mb-4 active:bg-industrial-700"
          onPress={() => handleSelectRole('OPERATOR')}
        >
          <Text className="text-xl font-bold text-white mb-1">Operator</Text>
          <Text className="text-industrial-400">Manage machines, log downtime, and checklists.</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="w-full bg-industrial-800 p-6 rounded-xl border border-industrial-600 active:bg-industrial-700"
          onPress={() => handleSelectRole('SUPERVISOR')}
        >
          <Text className="text-xl font-bold text-white mb-1">Supervisor</Text>
          <Text className="text-industrial-400">View reports, KPIs, and manage alerts.</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
