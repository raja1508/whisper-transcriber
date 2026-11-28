// Home screen: saved transcripts only. Tap one to expand it in place.
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PlayIcon } from './Icons';
import { Transcript, TranscriptItem } from './TranscriptItem';
import { copyText } from './copyText';
import { colors, components, spacing, typography } from './theme';

export type TranscriptSection = { title: string; items: Transcript[] };

type Props = {
  sections: TranscriptSection[];
  onDelete: (id: string) => void;
  onCopy?: (text: string) => void;
};

export function HomeScreen({ sections, onDelete, onCopy = copyText}: Props) {
  const insets = useSafeAreaInsets();
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = sections.filter((s) => s.items.length > 0);

  return (
    <View style={[components.screen, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Transcripts</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.screenX, paddingBottom: 150, flexGrow: 1 }}
      >
        {visible.length === 0 && (
          <View style={styles.empty}>
            <Text style={typography.transcriptPlaceholder}>No transcripts yet.</Text>
          </View>
        )}
        {visible.map((s, i) => (
          <View key={s.title} style={{ marginTop: i === 0 ? spacing.xl : spacing.xxxl }}>
            <Text style={[typography.sectionLabel, { marginBottom: 14 }]}>{s.title}</Text>
            <View style={{ gap: spacing.md }}>
              {s.items.map((t) => (
                <TranscriptItem
                  key={t.id}
                  item={t}
                  expanded={openId === t.id}
                  onToggle={() => setOpenId(openId === t.id ? null : t.id)}
                  onCopy={onCopy}
                  onDelete={(id) => {
                    setOpenId(null);
                    onDelete(id);
                  }}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.screenX, minHeight: 44, justifyContent: 'center' },
  title: { ...typography.screenTitle, color: colors.text },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 120 },
  fab: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
});