import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, components, logDot, sizes, spacing, typography } from './theme';
import type { LogEntry } from './models';

export function EngineLog({ entries }: { entries: LogEntry[] }) {
  return (
    <View style={components.logPanel}>
      <Text style={[typography.sectionLabel, { marginBottom: 10 }]}>Engine log</Text>
      <View style={{ gap: 6 }}>
        {entries.slice(-4).map((e) => (
          <View key={e.id} style={styles.line}>
            <View style={[styles.dot, { backgroundColor: logDot[e.tone] }]} />
            <Text style={[typography.log, { color: colors.textFaint }]}>{e.time}</Text>
            <Text style={[typography.log, { flex: 1 }]} numberOfLines={1}>
              {e.message}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: sizes.statusDot, height: sizes.statusDot, borderRadius: 4 },
});