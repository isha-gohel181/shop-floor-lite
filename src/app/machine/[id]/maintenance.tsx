import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { useSyncStore } from '@/services/syncQueue';
import { useAuthStore } from '@/store/useAuthStore';

// Mock Checklist Items (Could be in data.ts)
const CHECKLIST_ITEMS = [
  { id: '1', label: 'Check oil levels' },
  { id: '2', label: 'Inspect safety guards' },
  { id: '3', label: 'Clean debris from sensors' },
];

export default function MaintenanceScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToQueue } = useSyncStore();
  const { user } = useAuthStore();

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const toggleCheck = (itemId: string) => {
    if (checkedItems.includes(itemId)) {
      setCheckedItems(prev => prev.filter(i => i !== itemId));
    } else {
      setCheckedItems(prev => [...prev, itemId]);
    }
  };

  const handleSubmit = () => {
    if (checkedItems.length !== CHECKLIST_ITEMS.length) {
      Alert.alert('Incomplete', 'Please complete all checklist items before submitting.');
      return;
    }

    const payload = {
      machineId: id,
      items: checkedItems,
      notes,
      completedBy: user?.email,
      timestamp: Date.now(),
      tenantId: user?.tenantId,
    };

    addToQueue('MAINTENANCE_COMPLETE', payload);
    
    Alert.alert('Completed', 'Maintenance checklist saved.');
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-industrial-900" edges={['bottom']}>
      <Stack.Screen options={{ title: 'Maintenance', headerStyle: { backgroundColor: '#1f2933' }, headerTintColor: '#fff' }} />
      <ScrollView className="p-4">
        
        <View className="bg-blue-900/20 p-4 rounded-xl mb-6 border border-blue-800">
           <Text className="text-blue-200 font-bold mb-1">Daily Inspection</Text>
           <Text className="text-blue-300 text-xs">Ensure all items are checked.</Text>
        </View>

        <View className="mb-6 gap-3">
          {CHECKLIST_ITEMS.map((item) => (
             <TouchableOpacity
               key={item.id}
               onPress={() => toggleCheck(item.id)}
               className="bg-industrial-800 p-4 rounded-xl border border-industrial-600 flex-row items-center"
             >
               <View className={`w-8 h-8 rounded-full border-2 items-center justify-center mr-4 ${
                 checkedItems.includes(item.id) ? 'bg-green-500 border-green-500' : 'border-industrial-400'
               }`}>
                  {checkedItems.includes(item.id) && <FontAwesome5 name="check" size={14} color="white" />}
               </View>
               <Text className={`text-lg ${checkedItems.includes(item.id) ? 'text-white' : 'text-industrial-300'}`}>
                 {item.label}
               </Text>
             </TouchableOpacity>
          ))}
        </View>

        <Text className="text-white font-bold mb-2">Observations (Optional)</Text>
        <TextInput 
          className="bg-industrial-800 text-white p-4 rounded-xl border border-industrial-600 min-h-[100px] mb-6"
          placeholder="Any wear or unusual noises?"
          placeholderTextColor="#52606d"
          multiline
          textAlignVertical="top"
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity 
          className={`p-4 rounded-lg items-center mb-10 ${
             checkedItems.length === CHECKLIST_ITEMS.length ? 'bg-blue-600' : 'bg-industrial-700'
          }`}
          onPress={handleSubmit}
          disabled={checkedItems.length !== CHECKLIST_ITEMS.length}
        >
           <Text className={`font-bold text-lg ${
             checkedItems.length === CHECKLIST_ITEMS.length ? 'text-white' : 'text-industrial-500'
           }`}>Complete Checklist</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
