// Models: downloaded models (with delete) + available models (with download).
// The download progress is SIMULATED for now; replace startDownload with a real download later.
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from './ScreenHeader';
import { StorageCard } from './StorageCard';
import { ItemState, ModelListItem } from './ModelListItem';
import { MODELS, ModelId } from './models';
import { colors, components, spacing, typography } from './theme';

type Props = {
  downloaded: Record<ModelId, boolean>; // which models are on the device
  activeModel: ModelId;
  onDelete: (id: ModelId) => void;
  onDownload: (id: ModelId) => void; // called when a (simulated) download finishes
  onBack?: () => void; // omit when used as a tab
};

export function ModelsScreen({ downloaded, activeModel, onDelete, onDownload, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const [confirmId, setConfirmId] = useState<ModelId | null>(null);
  const [progress, setProgress] = useState<Partial<Record<ModelId, number>>>({});
  const timers = useRef<Partial<Record<ModelId, ReturnType<typeof setInterval>>>>({});

  const capacity = MODELS.reduce((s, m) => s + m.sizeMb, 0);
  const colorFor: Record<ModelId, string> = { tiny: colors.primary, base: colors.amber };

  const startDownload = (id: ModelId) => {
    if (timers.current[id]) return;
    let pct = 0;
    setProgress((p) => ({ ...p, [id]: 0 }));
    timers.current[id] = setInterval(() => {
      pct += 10;
      if (pct >= 100) {
        const t = timers.current[id];
        if (t) clearInterval(t);
        delete timers.current[id];
        setProgress((p) => {
          const next = { ...p };
          delete next[id];
          return next;
        });
        onDownload(id);
      } else {
        setProgress((p) => ({ ...p, [id]: pct }));
      }
    }, 200);
  };

  useEffect(
    () => () => {
      Object.values(timers.current).forEach((t) => t && clearInterval(t));
    },
    [],
  );

  const stateOf = (id: ModelId): ItemState =>
    progress[id] !== undefined ? 'downloading' : !downloaded[id] ? 'not-downloaded' : confirmId === id ? 'confirm' : 'downloaded';

  const have = MODELS.filter((m) => downloaded[m.id]);
  const available = MODELS.filter((m) => !downloaded[m.id]);

  const renderItem = (m: (typeof MODELS)[number]) => (
    <ModelListItem
      key={m.id}
      model={m}
      state={stateOf(m.id)}
      isActive={m.id === activeModel}
      progress={progress[m.id]}
      onAskDelete={() => setConfirmId(m.id)}
      onCancel={() => setConfirmId(null)}
      onConfirmDelete={() => {
        onDelete(m.id);
        setConfirmId(null);
      }}
      onDownload={() => startDownload(m.id)}
    />
  );

  return (
    <View
      style={[
        components.screen,
        { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.lg, paddingHorizontal: spacing.screenX },
      ]}
    >
      <ScreenHeader title="Models" onBack={onBack} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: spacing.lg }}>
        <View style={{ marginTop: spacing.xxl }}>
          <StorageCard
            capacityMb={capacity}
            segments={have.map((m) => ({ id: m.id, mb: m.sizeMb, color: colorFor[m.id] }))}
          />
        </View>

        <Text style={[typography.sectionLabel, styles.label]}>Downloaded</Text>
        <View style={{ gap: spacing.md }}>
          {have.length > 0 ? have.map(renderItem) : <Text style={typography.transcriptPlaceholder}>No models downloaded.</Text>}
        </View>

        <Text style={[typography.sectionLabel, styles.label]}>Available to download</Text>
        <View style={{ gap: spacing.md }}>
          {available.length > 0 ? available.map(renderItem) : <Text style={typography.transcriptPlaceholder}>All models are downloaded.</Text>}
        </View>

        <Text style={styles.footer}>Models run on your device. Deleting one doesn’t affect your saved transcripts.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: spacing.xxxl, marginBottom: spacing.md + 2 },
  footer: { ...typography.caption, lineHeight: 20, textAlign: 'center', marginTop: spacing.xxxl },
});