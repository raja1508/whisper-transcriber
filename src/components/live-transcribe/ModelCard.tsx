// Model picker card used on the Live transcribe screen (Tiny / Base).
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusChip } from './StatusChip';
import { colors, components, radii, spacing, typography } from './theme';
import type { ModelInfo, ModelStatus } from './models';

type Props = {
  model: ModelInfo;
  selected: boolean;
  status: ModelStatus;
  statusLabel?: string; // overrides the chip text, e.g. "Downloading 42%"
  disabled?: boolean; // e.g. while recording
  onPress: () => void;
};

export function ModelCard({ model, selected, status, statusLabel, disabled, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.card,
        selected ? components.modelCard.selected : components.modelCard.default,
        disabled && !selected && { opacity: 0.6 },
      ]}
    >
      <View style={styles.top}>
        <Text style={[typography.modelName, { color: colors.text }]}>{model.name}</Text>
        <StatusChip status={status} label={statusLabel} />
      </View>
      <Text style={[typography.caption, { color: colors.textMuted }]}>{model.description}</Text>
      <Text style={[typography.captionSmall, { color: colors.textFaint }]}>~{model.sizeMb} MB</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: radii.modelCard,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    gap: 6,
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});