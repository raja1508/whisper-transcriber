// One row on the Models screen: downloaded → confirm delete → not downloaded.
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusChip } from './StatusChip';
import { WaveIcon } from './Icons';
import { colors, components, radii, sizes, spacing, typography } from './theme';
import type { ModelInfo } from './models';

export type ItemState = 'downloaded' | 'confirm' | 'not-downloaded' | 'downloading';

type Props = {
  model: ModelInfo;
  state: ItemState;
  isActive: boolean;
  progress?: number; // 0–100, used while state = 'downloading'
  onAskDelete: () => void;
  onCancel: () => void;
  onConfirmDelete: () => void;
  onDownload: () => void;
};

export function ModelListItem({ model, state, isActive, progress = 0, onAskDelete, onCancel, onConfirmDelete, onDownload }: Props) {
  const card =
    state === 'confirm'
      ? components.modelCard.confirmDelete
      : state === 'not-downloaded'
        ? components.modelCard.notDownloaded
        : state === 'downloading'
          ? components.modelCard.selected
        : { ...components.modelCard.default };

  return (
    <View style={[styles.card, card]}>
      {state === 'downloaded' && (
        <View style={styles.row}>
          <View style={styles.disc}>
            <WaveIcon />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.nameRow}>
              <Text style={[typography.modelName, { color: colors.text }]}>{model.name}</Text>
              <StatusChip status={isActive ? 'active' : 'ready'} />
            </View>
            <Text style={[typography.caption, { marginTop: 5 }]}>
              {model.sizeMb} MB · {model.description.split(',')[0]}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Delete ${model.name} model`}
            onPress={onAskDelete}
            style={components.deleteIconButton}
          >
            <Feather name="trash-2" size={sizes.icon} color={colors.dangerIcon} />
          </Pressable>
        </View>
      )}

      {state === 'confirm' && (
        <View>
          <Text style={typography.confirmTitle}>Delete {model.name} model?</Text>
          <Text style={[typography.confirmBody, { marginTop: 6 }]}>
            This frees {model.sizeMb} MB. You can download it again anytime.
          </Text>
          <View style={styles.buttons}>
            <Pressable accessibilityRole="button" onPress={onCancel} style={components.confirmCancel}>
              <Text style={[typography.button, { color: colors.textStrong }]}>Cancel</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={onConfirmDelete} style={components.confirmDelete}>
              <Text style={[typography.button, { color: colors.onPrimary }]}>Delete</Text>
            </Pressable>
          </View>
        </View>
      )}

      {state === 'downloading' && (
        <View>
          <View style={styles.nameRow}>
            <Text style={[typography.modelName, { color: colors.text }]}>{model.name}</Text>
            <Text style={[typography.chip, { color: colors.primaryText }]}>Downloading…</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${progress}%` }]} />
          </View>
          <Text style={[typography.caption, { marginTop: 8 }]}>
            {Math.round((model.sizeMb * progress) / 100)} of {model.sizeMb} MB
          </Text>
        </View>
      )}

      {state === 'not-downloaded' && (
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[typography.modelName, { color: colors.textFaint }]}>{model.name}</Text>
            <Text style={[typography.caption, { color: colors.textFaint, marginTop: 5 }]}>
              {model.sizeMb} MB · {model.description.split(',')[0]}
            </Text>
          </View>
          <Pressable accessibilityRole="button" onPress={onDownload} style={components.downloadButton}>
            <Feather name="download" size={18} color={colors.primaryText} />
            <Text style={[typography.button, { color: colors.primaryText }]}>Download</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radii.card, padding: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  disc: {
    width: sizes.iconDisc,
    height: sizes.iconDisc,
    borderRadius: radii.round,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  track: { height: sizes.storageBar, borderRadius: radii.round, backgroundColor: colors.surface, overflow: 'hidden', marginTop: 12 },
  fill: { height: '100%', backgroundColor: colors.primary },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 14 },
});