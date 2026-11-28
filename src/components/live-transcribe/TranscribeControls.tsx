import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { IconButton } from './IconButton';
import { PauseIcon, PlayIcon } from './Icons';
import { colors, components, sizes, typography } from './theme';

type Props = {
  isRecording: boolean;
  disabled?: boolean; // e.g. while a model downloads / initializes
  onToggle: () => void;
  onClear: () => void;
  onCopy: () => void;
};

export function TranscribeControls({ isRecording, disabled, onToggle, onClear, onCopy }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.item}>
        <IconButton size="side" label="Clear transcript" onPress={onClear}>
          <Feather name="x" size={sizes.icon} color={colors.textStrong} />
        </IconButton>
        <Text style={typography.captionSmall}>Clear</Text>
      </View>

      <View style={styles.item}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isRecording ? 'Stop transcription' : 'Start transcription'}
          onPress={onToggle}
          disabled={disabled}
          style={({ pressed }) => [components.mainButton, (pressed || disabled) && { opacity: disabled ? 0.5 : 0.85 }]}
        >
          {isRecording ? <PauseIcon /> : <PlayIcon />}
        </Pressable>
        <Text style={typography.controlLabel}>{isRecording ? 'Stop' : 'Start'}</Text>
      </View>

      <View style={styles.item}>
        <IconButton size="side" label="Copy transcript" onPress={onCopy}>
          <Feather name="copy" size={sizes.icon} color={colors.textStrong} />
        </IconButton>
        <Text style={typography.captionSmall}>Copy</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', gap: 32 },
  item: { alignItems: 'center', gap: 6, minWidth: 56 },
});