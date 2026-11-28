import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, waveform } from './theme';

type Props = {
  isLive: boolean;
  levels?: number[]; // optional real mic levels (0–1), length = barCount
};

export function Waveform({ isLive, levels }: Props) {
  const bars = useMemo(
    () =>
      Array.from({ length: waveform.barCount }, (_, i) => {
        const live = levels
          ? 6 + (levels[i] ?? 0) * 46
          : waveform.sampleHeights[i] + waveform.liveHeightBoost;
        return {
          height: isLive ? live : waveform.idleBarHeight,
          color: isLive ? waveform.bands[Math.floor(i / 8)] : colors.waveIdle,
        };
      }),
    [isLive, levels],
  );

  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {bars.map((b, i) => (
        <View key={i} style={{ width: waveform.barWidth, height: b.height, borderRadius: 2, backgroundColor: b.color }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: waveform.height, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});