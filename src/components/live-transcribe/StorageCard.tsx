import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, components, radii, sizes, typography } from './theme';

type Segment = { id: string; mb: number; color: string };

export function StorageCard({ segments, capacityMb }: { segments: Segment[]; capacityMb: number }) {
  const total = segments.reduce((sum, s) => sum + s.mb, 0);
  return (
    <View style={components.card}>
      <Text style={typography.sectionLabel}>Storage used</Text>
      <View style={styles.valueRow}>
        <Text style={[typography.storageValue, { color: colors.text }]}>{total} MB</Text>
        <Text style={[typography.body, { color: colors.textMuted, fontSize: 14 }]}>on this device</Text>
      </View>
      <View style={styles.track}>
        {segments.map((s) => (
          <View key={s.id} style={{ width: `${(s.mb / capacityMb) * 100}%`, backgroundColor: s.color }} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  valueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  track: {
    flexDirection: 'row',
    height: sizes.storageBar,
    borderRadius: radii.round,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
    marginTop: 14,
  },
});