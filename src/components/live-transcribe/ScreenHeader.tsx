import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { IconButton } from './IconButton';
import { colors, sizes, spacing, typography } from './theme';

type Props = {
  title: string;
  onBack?: () => void; // omit to hide the back button
  onSettings?: () => void; // omit to hide the settings button
};

export function ScreenHeader({ title, onBack, onSettings }: Props) {
  return (
    <View style={styles.row}>
      {onBack && (
        <IconButton label="Back" onPress={onBack}>
          <Feather name="chevron-left" size={sizes.icon} color={colors.textStrong} />
        </IconButton>
      )}
      <Text style={styles.title}>{title}</Text>
      {onSettings && (
        <IconButton label="Settings" onPress={onSettings}>
          <Feather name="sliders" size={sizes.icon} color={colors.textStrong} />
        </IconButton>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { ...typography.screenTitle, flex: 1, color: colors.text, textAlign: "center", marginLeft: 36},
});