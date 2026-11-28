import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { components } from './theme';

type Props = {
  label: string;
  onPress?: () => void;
  size?: 'header' | 'side';
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

export function IconButton({ label, onPress, size = 'header', style, children }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        size === 'side' ? components.sideButton : components.iconButton,
        pressed && { opacity: 0.7 },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}