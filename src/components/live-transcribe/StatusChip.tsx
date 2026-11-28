import React from 'react';
import { Text, View } from 'react-native';
import { components, colors, typography } from './theme';
import type { ModelStatus } from './models';

const LABEL: Record<ModelStatus, string> = {
  active: 'Active',
  ready: 'Ready',
  initializing: 'Initializing',
  'not-installed': 'Not installed',
};

export function StatusChip({ status, label }: { status: ModelStatus; label?: string }) {
  const isActive = status === 'active';
  return (
    <View style={[components.chip.base, isActive ? components.chip.active : components.chip.ready]}>
      <Text
        style={[
          typography.chip,
          isActive ? components.chip.activeText : components.chip.readyText,
          status === 'initializing' && { color: colors.primaryText },
        ]}
      >
        {label ?? LABEL[status]}
      </Text>
    </View>
  );
}