import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useMachineStore } from '@/store/useMachineStore';
import { MachineCard } from '@/components/MachineCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/useAuthStore';

export default function DashboardScreen() {
  const router = useRouter();
  const { machines } = useMachineStore();
  const { user } = useAuthStore();

  return (
    <SafeAreaView className="flex-1 bg-industrial-900 px-4" edges={['top']}>
      <View className="py-4">
        <Text className="text-2xl font-bold text-white">Machine Status</Text>
        <Text className="text-industrial-300">
          {user?.role === 'OPERATOR' ? 'Operator View' : 'Supervisor Overview'}
        </Text>
      </View>

      <FlatList
        data={machines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MachineCard
            machine={item}
            onPress={() => router.push(`/machine/${item.id}`)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
