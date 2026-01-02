import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const { login, user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role) {
        router.replace('/(tabs)/dashboard');
      } else {
        router.replace('/role-selection');
      }
    }
  }, [isAuthenticated, user, router]);

  const handleLogin = () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter an email address');
      return;
    }
    login(email.trim());
    // Navigation handled by useEffect
  };

  return (
    <SafeAreaView className="flex-1 bg-industrial-900 justify-center items-center p-6">
      <View className="w-full max-w-sm bg-industrial-800 p-8 rounded-2xl shadow-xl">
        <Text className="text-3xl font-bold text-white mb-2 text-center">Shop Floor Lite</Text>
        <Text className="text-industrial-300 mb-8 text-center">Industrial Operation Suite</Text>

        <View className="mb-6">
          <Text className="text-industrial-300 mb-2 font-medium">Email Address</Text>
          <TextInput
            className="w-full bg-industrial-700 text-white p-4 rounded-lg border border-industrial-600 focus:border-brand-primary"
            placeholder="operator@factory.com"
            placeholderTextColor="#7b8794"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <TouchableOpacity 
          className="w-full bg-brand-primary p-4 rounded-lg items-center active:bg-blue-600"
          onPress={handleLogin}
        >
          <Text className="text-white font-bold text-lg">Sign In</Text>
        </TouchableOpacity>

        <Text className="text-industrial-500 text-xs text-center mt-6">
          Mock Auth: Enter any email to proceed
        </Text>
      </View>
    </SafeAreaView>
  );
}
