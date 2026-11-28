// Live transcribe screen. Covers BOTH designs:
//  - idle:     isRecording = false, onBack provided
//  - speaking: isRecording = true, no onBack (back arrow hidden)
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from './ScreenHeader';
import { ModelCard } from './ModelCard';
import { TranscriptCard } from './TranscriptCard';
import { Waveform } from './Waveform';
import { EngineLog } from './EngineLog';
import { TranscribeControls } from './TranscribeControls';
import { MODELS, LogEntry, ModelId, ModelStatus } from './models';
import { colors, components, spacing, typography } from './theme';

type Props = {
  model: ModelId;
  onModelChange: (id: ModelId) => void;
  isRecording: boolean;
  onToggleRecording: () => void;
  transcript: string;
  pendingText?: string;
  seconds: number;
  logs: LogEntry[];
  levels?: number[];
  onClear: () => void;
  onCopy: () => void;
  onBack?: () => void;
  onOpenSettings?: () => void;
  modelStatus?: (id: ModelId) => { status: ModelStatus; label?: string };
  busy?: boolean; // model downloading / initializing
  statusText?: string; // shown in the transcript card while busy
};

export function LiveTranscribeScreen(p: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        components.screen,
        { paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.lg, paddingHorizontal: spacing.screenX },
      ]}
    >
      <ScreenHeader title="Live transcribe" onBack={p.onBack} onSettings={p.onOpenSettings} />

      <Text style={[typography.sectionLabel, styles.label]}>Model</Text>
      <View style={styles.models}>
        {MODELS.map((m) => (
          <ModelCard
            key={m.id}
            model={m}
            selected={p.model === m.id}
            status={p.modelStatus?.(m.id).status ?? (p.model === m.id ? 'active' : 'ready')}
            statusLabel={p.modelStatus?.(m.id).label}
            disabled={p.isRecording || p.busy}
            onPress={() => p.onModelChange(m.id)}
          />
        ))}
      </View>

      <View style={{ marginTop: spacing.xl }}>
        <TranscriptCard text={p.transcript} pendingText={p.pendingText} isLive={p.isRecording} seconds={p.seconds} placeholder={p.statusText} />
      </View>

      <View style={{ marginTop: spacing.lg }}>
        <Waveform isLive={p.isRecording} levels={p.levels} />
      </View>

      <View style={{ marginTop: spacing.lg }}>
        <EngineLog entries={p.logs} />
      </View>

      <View style={styles.controls}>
        <TranscribeControls
          isRecording={p.isRecording}
          disabled={p.busy}
          onToggle={p.onToggleRecording}
          onClear={p.onClear}
          onCopy={p.onCopy}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: spacing.xxl, marginBottom: spacing.md },
  models: { flexDirection: 'row', gap: spacing.md },
  controls: { flex: 1, justifyContent: 'flex-end' },
});