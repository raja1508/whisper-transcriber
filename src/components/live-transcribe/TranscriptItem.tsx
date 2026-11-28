// One saved transcript: small preview → tap to expand the full text in place.
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { WaveIcon } from './Icons';
import { colors, components, radii, sizes, spacing, typography } from '../live-transcribe/theme';

export type Transcript = {
  id: string;
  title: string;
  duration: string;
  time: string; // e.g. "9:41 AM"
  text: string;
};

type Props = {
  item: Transcript;
  expanded: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
  onDelete: (id: string) => void;
};

export function TranscriptItem({ item, expanded, onToggle, onCopy, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);

  // Collapsing resets the delete confirmation
  useEffect(() => {
    if (!expanded) setConfirming(false);
  }, [expanded]);

  return (
    <View style={[styles.card, expanded ? styles.cardOpen : styles.cardClosed, confirming && components.modelCard.confirmDelete]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={onToggle}
        style={styles.header}
      >
        <View style={styles.disc}>
          <WaveIcon />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
            <Text style={styles.duration}>  {item.duration}</Text>
          </Text>
          <Text style={styles.meta}>{item.time}</Text>
        </View>
        <Feather name={expanded ? 'chevron-up' : 'chevron-down'} size={sizes.icon} color={colors.textMuted} />
      </Pressable>

      {!expanded ? (
        <Text style={styles.preview} numberOfLines={2}>
          {item.text}
        </Text>
      ) : confirming ? (
        <View style={{ marginTop: spacing.md }}>
          <Text style={typography.confirmTitle}>Delete this transcript?</Text>
          <Text style={[typography.confirmBody, { marginTop: 6 }]}>This can’t be undone.</Text>
          <View style={styles.buttons}>
            <Pressable accessibilityRole="button" onPress={() => setConfirming(false)} style={components.confirmCancel}>
              <Text style={[typography.button, { color: colors.textStrong }]}>Cancel</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => onDelete(item.id)} style={components.confirmDelete}>
              <Text style={[typography.button, { color: colors.onPrimary }]}>Delete</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View>
          <Text style={styles.full} selectable>
            {item.text}
          </Text>
          <View style={styles.buttons}>
            <Pressable accessibilityRole="button" onPress={() => onCopy(item.text)} style={styles.copyBtn}>
              <Feather name="copy" size={18} color={colors.textStrong} />
              <Text style={[typography.button, { color: colors.textStrong }]}>Copy</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setConfirming(true)} style={styles.deleteBtn}>
              <Feather name="trash-2" size={18} color={colors.dangerIcon} />
              <Text style={[typography.button, { color: colors.danger }]}>Delete</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radii.card, padding: spacing.lg, borderWidth: 1 },
  cardClosed: { backgroundColor: colors.surfaceMuted, borderColor: 'transparent' },
  cardOpen: { backgroundColor: colors.surface, borderColor: colors.border },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  disc: {
    width: sizes.iconDisc,
    height: sizes.iconDisc,
    borderRadius: radii.round,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: colors.text },
  duration: { fontFamily: 'Inter_500Medium', fontSize: 13, color: colors.primaryIcon },
  meta: { ...typography.caption, marginTop: 4 },
  preview: { ...typography.caption, lineHeight: 19, marginTop: spacing.md },
  full: { ...typography.body, color: colors.textSecondary, marginTop: spacing.lg },
  buttons: { flexDirection: 'row', gap: 10, marginTop: spacing.lg },
  copyBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.button,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  deleteBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.button,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});