// app/(tabs)/_layout.tsx — simple built-in tab bar, icons only (no custom tab bar component).
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { WaveIcon } from '@/components/live-transcribe/Icons';
import { colors } from '@/components/live-transcribe/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Transcripts',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="live-transcriber" // must match the file name: live-transcribe.tsx
        options={{
          title: 'Live transcribe',
          tabBarIcon: ({ color }) => <WaveIcon size={24} color={color} />,
        }}
      />

    </Tabs>
  );
}