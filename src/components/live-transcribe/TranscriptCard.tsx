// Fixed-height transcript card. Text scrolls INSIDE the card and stays pinned
// to the newest words; the top edge fades to show there is more above.
import React, { useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, components, sizes, spacing, typography } from './theme';

type Props = {
  text: string; // finalized words
  pendingText?: string; // newest words still being recognized (shown faded)
  isLive: boolean;
  seconds: number;
  placeholder?: string; // shown while empty (e.g. download / init status)
};

const FADE_STEPS = 8;

const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function TranscriptCard({ text, pendingText, isLive, seconds, placeholder }: Props) {
  const scroller = useRef<ScrollView>(null);
  const followLatest = useRef(true);
  const badge = isLive ? colors.live : colors.idle;
  const empty = !text && !pendingText;

  return (
    <View style={[components.card, styles.card]}>
      <View style={styles.header}>
        <Text style={typography.sectionLabel}>Transcript</Text>
        <View style={styles.badge}>
          <View style={[styles.dot, { backgroundColor: badge }]} />
          <Text style={[typography.badge, { color: badge }]}>{isLive ? 'LIVE' : 'IDLE'}</Text>
          <Text style={[typography.badge, { color: colors.textFaint, fontFamily: typography.body.fontFamily }]}>
            {fmt(isLive ? seconds : 0)}
          </Text>
        </View>
      </View>

      <View style={styles.textArea}>
        {empty ? (
          <Text style={typography.transcriptPlaceholder}>
            {placeholder ?? 'Tap play and start speaking. Words appear here as you talk.'}
          </Text>
        ) : (
          <ScrollView
            ref={scroller}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={50}
            onScroll={(e) => {
              const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
              followLatest.current =
                contentSize.height - (contentOffset.y + layoutMeasurement.height) < 24;
            }}
            onContentSizeChange={() => {
              if (followLatest.current) scroller.current?.scrollToEnd({ animated: true });
            }}
          >
            <Text style={typography.transcript}>
              {text}
              {pendingText ? <Text style={{ color: colors.textPending }}> {pendingText}</Text> : null}
            </Text>
          </ScrollView>
        )}
        {/* Top fade built from plain Views (no native gradient module needed) */}
        <View pointerEvents="none" style={styles.fade}>
          {Array.from({ length: FADE_STEPS }, (_, i) => (
            <View
              key={i}
              style={{
                height: sizes.transcriptFade / FADE_STEPS,
                backgroundColor: colors.surface,
                opacity: 1 - i / (FADE_STEPS - 1),
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { height: sizes.transcriptCardHeight, paddingVertical: 18, paddingHorizontal: spacing.xl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  badge: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: sizes.liveDot, height: sizes.liveDot, borderRadius: 4 },
  textArea: { height: sizes.transcriptTextHeight, overflow: 'hidden' },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, height: sizes.transcriptFade },
});