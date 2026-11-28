// Floating round-button tab bar (same look as the original design's bottom nav).
// Plain Views + Feather icons only: no svg or gradient libraries.
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WaveIcon } from './Icons';
import { colors, radii, shadows, sizes, spacing } from '../live-transcribe/theme';

// Props type taken from expo-router's <Tabs tabBar>, so no direct @react-navigation import is needed.
type TabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0];

// Route name → icon. Add new tabs here (e.g. models → sliders).
function TabIcon({ name, color }: { name: string; color: string }) {
  switch (name) {
    case 'index':
      return <Feather name="home" size={sizes.icon} color={color} />;
    case 'live-transcribe':
      return <WaveIcon color={color} />;
    case 'models':
      return <Feather name="sliders" size={sizes.icon} color={color} />;
    default:
      return <Feather name="circle" size={sizes.icon} color={color} />;
  }
}

export function FloatingTabBar({ state, descriptors, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.sm }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const { options } = descriptors[route.key];
        const label = options.title ?? route.name;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: focused }}
            onPress={onPress}
            onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
            style={[styles.btn, focused ? [styles.active, shadows.primary] : styles.idle]}
          >
            <TabIcon name={route.name} color={focused ? colors.onPrimary : colors.textStrong} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    paddingTop: spacing.sm,
    backgroundColor: colors.background,
  },
  btn: {
    width: sizes.controlSide,
    height: sizes.controlSide,
    borderRadius: radii.round,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idle: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  active: { backgroundColor: colors.primary },
});