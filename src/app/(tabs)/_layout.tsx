import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'expo-router';
import { TouchableOpacity, Text } from 'react-native';
import colors from 'tailwindcss/colors';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const isSupervisor = user?.role === 'SUPERVISOR';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#0070f3', // Brand Primary
        tabBarInactiveTintColor: '#7b8794', // Industrial 400
        tabBarStyle: {
          backgroundColor: '#1f2933', // Industrial 900
          borderTopColor: '#323f4b', // Industrial 800
        },
        headerShown: false,
      }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Machines',
          tabBarIcon: ({ color }) => <TabBarIcon name="cogs" color={color} />,
          headerShown: true,
          headerRight: () => (
            <TouchableOpacity onPress={() => { logout(); router.replace('/'); }} style={{ marginRight: 15 }}>
              <Text style={{ color: '#0070f3', fontSize: 16 }}>Logout</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color }) => <TabBarIcon name="bell" color={color} />,
          href: isSupervisor ? '/(tabs)/alerts' : null, // Hide if not supervisor
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Reports',
          tabBarIcon: ({ color }) => <TabBarIcon name="bar-chart" color={color} />,
          href: isSupervisor ? '/(tabs)/reports' : null, // Hide if not supervisor
        }}
      />
    </Tabs>
  );
}
