import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { DOWNTIME_REASONS } from '@/constants/data';
import { useSyncStore } from '@/services/syncQueue';
import { useAuthStore } from '@/store/useAuthStore';
import { useMachineStore } from '@/store/useMachineStore';
import { DowntimeReason } from '@/types';

export default function DowntimeScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToQueue } = useSyncStore();
  const { user } = useAuthStore();
  const { updateStatus } = useMachineStore();

  const [level1, setLevel1] = useState<DowntimeReason | null>(null);
  const [level2, setLevel2] = useState<DowntimeReason | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const handleCapturePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission Denied', 'Camera permission is required.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      // Compress
      const manipResult = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 800 } }],
        { compress: 0.5, format: ImageManipulator.SaveFormat.JPEG }
      );
      setImageUri(manipResult.uri);
    }
  };

  const handleSubmit = () => {
    if (!level1) {
      Alert.alert('Required', 'Please select a reason category.');
      return;
    }

    const payload = {
      machineId: id,
      reasonCode: level2 ? level2.code : level1.code,
      reasonLabel: level2 ? `${level1.label} - ${level2.label}` : level1.label,
      notes,
      photoUri: imageUri,
      reportedBy: user?.email,
      timestamp: Date.now(),
      tenantId: user?.tenantId,
    };

    // 1. Optimistic Update (Machine Status -> OFF)
    if (typeof id === 'string') {
        updateStatus(id, 'OFF');
    }

    // 2. Add to Sync Queue
    addToQueue('DOWNTIME_LOG', payload);

    // 3. Go back
    Alert.alert('Submitted', 'Downtime event logged successfully (Offline-First).');
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-industrial-900" edges={['bottom']}>
      <Stack.Screen options={{ title: 'Report Downtime', headerStyle: { backgroundColor: '#1f2933' }, headerTintColor: '#fff' }} />
      <ScrollView className="p-4">
        
        {/* Step 1: Reason Selection */}
        <Text className="text-white font-bold mb-2">1. Select Category</Text>
        <View className="flex-row flex-wrap gap-2 mb-4">
          {DOWNTIME_REASONS.map((r) => (
             <TouchableOpacity
               key={r.code}
               onPress={() => { setLevel1(r); setLevel2(null); }}
               className={`p-3 rounded-lg border ${level1?.code === r.code ? 'bg-blue-600 border-blue-400' : 'bg-industrial-800 border-industrial-600'}`}
             >
               <Text className={`font-medium ${level1?.code === r.code ? 'text-white' : 'text-industrial-300'}`}>{r.label}</Text>
             </TouchableOpacity>
          ))}
        </View>

        {level1 && level1.children && (
          <View className="mb-4 animate-fade-in">
            <Text className="text-white font-bold mb-2">2. Specific Reason</Text>
            <View className="flex-row flex-wrap gap-2">
              {level1.children.map((child) => (
                <TouchableOpacity
                  key={child.code}
                  onPress={() => setLevel2(child)}
                  className={`p-3 rounded-lg border ${level2?.code === child.code ? 'bg-blue-600 border-blue-400' : 'bg-industrial-800 border-industrial-600'}`}
                >
                  <Text className={`font-medium ${level2?.code === child.code ? 'text-white' : 'text-industrial-300'}`}>{child.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Step 2: Photo */}
        <Text className="text-white font-bold mb-2 mt-2">3. Attach Photo (Optional)</Text>
        <TouchableOpacity 
          className="bg-industrial-800 border-dashed border-2 border-industrial-600 p-8 rounded-xl items-center mb-4"
          onPress={handleCapturePhoto}
        >
          {imageUri ? (
            <Image source={{ uri: imageUri }} className="w-full h-40 rounded-lg" resizeMode="cover" />
          ) : (
            <>
              <FontAwesome5 name="camera" size={24} color="#7b8794" />
              <Text className="text-industrial-400 mt-2">Tap to take photo</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Step 3: Notes */}
        <Text className="text-white font-bold mb-2">4. Notes</Text>
        <TextInput 
          className="bg-industrial-800 text-white p-4 rounded-xl border border-industrial-600 min-h-[100px] mb-6"
          placeholder="Describe the issue..."
          placeholderTextColor="#52606d"
          multiline
          textAlignVertical="top"
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity 
          className="bg-red-600 p-4 rounded-lg items-center mb-10"
          onPress={handleSubmit}
        >
           <Text className="text-white font-bold text-lg">Submit Downtime</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
