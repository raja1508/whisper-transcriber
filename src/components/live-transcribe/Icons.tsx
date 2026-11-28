// Custom icons, drawn with plain Views (no react-native-svg / native modules needed).
// Everything else uses Feather from @expo/vector-icons.
import React from 'react';
import { View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { sizes } from './theme';

type IconProps = { size?: number; color?: string };

// Solid, rounded play triangle
export function PlayIcon({ size = sizes.iconLarge, color = '#fff' }: IconProps) {
  return <MaterialIcons name="play-arrow" size={size + 4} color={color} />;
}

// Two solid rounded bars
export function PauseIcon({ size = 28, color = '#fff' }: IconProps) {
  const s = size / 24;
  const bar = { position: 'absolute' as const, top: 6 * s, width: 3.6 * s, height: 12 * s, borderRadius: 1.6 * s, backgroundColor: color };
  return (
    <View style={{ width: size, height: size }}>
      <View style={[bar, { left: 7 * s }]} />
      <View style={[bar, { left: 13.4 * s }]} />
    </View>
  );
}

// Five rounded vertical bars of different heights
export function WaveIcon({ size = sizes.icon, color = '#1E9BF5' }: IconProps) {
  const s = size / 24;
  const w = sizes.iconStroke * s;
  const bars: [number, number][] = [[5, 4], [9, 12], [13, 6], [17, 16], [21, 2]]; // [x, length] in 24px space
  return (
    <View style={{ width: size, height: size }}>
      {bars.map(([x, len]) => {
        const h = (len + sizes.iconStroke) * s;
        return (
          <View
            key={x}
            style={{ position: 'absolute', left: x * s - w / 2, top: 12 * s - h / 2, width: w, height: h, borderRadius: w / 2, backgroundColor: color }}
          />
        );
      })}
    </View>
  );
}