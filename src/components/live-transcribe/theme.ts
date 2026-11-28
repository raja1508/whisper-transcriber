// theme.ts
// Design tokens for: Live transcribe, Live transcribe (speaking), Models (settings).
// React Native / Expo friendly. Fonts: Inter (body) + Oxanium (display), both via @expo-google-fonts.

import { Platform, TextStyle, ViewStyle } from 'react-native';

/* ───────────── Colors ───────────── */
export const colors = {
  // Surfaces
  background: '#F7F8FC',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF0F6', // log panel, neutral chips, waveform track
  surfaceGone: '#F1F3F8', // "not downloaded" model card
  border: '#E3E6EE',
  borderDashed: '#D5D9E2',

  // Text
  text: '#111827',
  textStrong: '#374151',
  textSecondary: '#4B5563',
  textMuted: '#6B7280', // section labels, captions
  textSoft: '#7A8091', // card sub-lines
  textFaint: '#9CA3AF', // placeholders, timestamps
  textPending: '#B8BDC9', // newest, still-recognizing words
  onPrimary: '#FFFFFF',

  // Brand / accents
  primary: '#2196F3',
  primaryTint: '#EAF4FF', // selected model card, icon discs
  primaryIcon: '#1E9BF5',
  primaryText: '#1E86DC',
  amber: '#F6B94C',
  violet: '#8B2BE2',

  // Status
  success: '#22C55E', // log dot: active
  successBg: '#E6F7EC', // "Active" chip
  successText: '#15803D',
  live: '#EF4444', // LIVE badge
  idle: '#9CA3AF',
  dotIdle: '#C9CDD6', // log dot: idle
  dotInfo: '#2196F3', // log dot: info

  // Destructive (delete model)
  danger: '#DC2626',
  dangerIcon: '#DC2626',
  dangerBg: '#FEF2F2',
  dangerBorder: '#F5C6C6',
  dangerCardBorder: '#F5A3A3',
  dangerTitle: '#991B1B',
  dangerBody: '#7F1D1D',

  // Waveform
  waveIdle: '#D5D9E2',
} as const;

/* Waveform: bars are split into four colored bands (left → right) */
export const waveform = {
  barCount: 32,
  barWidth: 3,
  idleBarHeight: 6,
  liveHeightBoost: 12,
  height: 64,
  bands: [colors.primary, colors.amber, colors.violet, colors.waveIdle], // 8 bars each
  sampleHeights: [
    8, 14, 22, 12, 30, 20, 38, 26, 16, 34, 24, 42, 30, 14, 26, 36, 18, 28, 40, 22,
    12, 32, 20, 26, 16, 10, 8, 6, 6, 6, 6, 6,
  ],
} as const;

/* ───────────── Typography ───────────── */
export const fonts = {
  // Names as registered by @expo-google-fonts/inter and /oxanium
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemibold: 'Inter_600SemiBold',
  display: 'Oxanium_700Bold',
  displaySemibold: 'Oxanium_600SemiBold',
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) as string,
} as const;

export const typography = {
  screenTitle: { fontFamily: fonts.bodySemibold, fontSize: 18 },
  sectionLabel: {
    fontFamily: fonts.bodySemibold,
    fontSize: 12,
    letterSpacing: 0.96, // .08em
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
  modelName: { fontFamily: fonts.display, fontSize: 20 },
  storageValue: { fontFamily: fonts.display, fontSize: 30 },
  transcript: { fontFamily: fonts.bodyMedium, fontSize: 18, lineHeight: 27, color: colors.text },
  transcriptPlaceholder: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.textFaint },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 23 },
  caption: { fontFamily: fonts.body, fontSize: 13, color: colors.textSoft },
  captionSmall: { fontFamily: fonts.body, fontSize: 12, color: colors.textMuted },
  chip: { fontFamily: fonts.bodySemibold, fontSize: 11 },
  badge: { fontFamily: fonts.bodySemibold, fontSize: 12 }, // LIVE / IDLE
  button: { fontFamily: fonts.bodySemibold, fontSize: 14 },
  controlLabel: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.textStrong },
  log: { fontFamily: fonts.mono, fontSize: 12, color: colors.textSecondary },
  confirmTitle: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.dangerTitle },
  confirmBody: { fontFamily: fonts.body, fontSize: 13, lineHeight: 20, color: colors.dangerBody },
} satisfies Record<string, TextStyle>;

/* ───────────── Spacing, radii, sizes ───────────── */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 30,
  screenX: 24, // horizontal screen padding
} as const;

export const radii = {
  card: 24,
  modelCard: 22,
  panel: 22,
  pill: 20,
  button: 22,
  chip: 10,
  round: 999,
} as const;

export const sizes = {
  iconButton: 44, // header + delete buttons
  controlSide: 52, // Clear / Copy
  controlMain: 72, // play / pause
  iconDisc: 46,
  icon: 22,
  iconLarge: 30,
  iconStroke: 1.6,
  statusDot: 7,
  liveDot: 8,
  storageBar: 8,
  headerTop: 56,
  // Live transcribe layout
  transcriptCardHeight: 190, // FIXED — text scrolls inside, card never grows
  transcriptTextHeight: 124,
  transcriptFade: 40,
  logPanelHeight: 128,
  modelCardMinHeight: 76,
} as const;

/* ───────────── Shadows ───────────── */
export const shadows = {
  primary: {
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
} satisfies Record<string, ViewStyle>;

/* ───────────── Component presets ───────────── */
export const components = {
  screen: { flex: 1, backgroundColor: colors.background } as ViewStyle,

  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.xl,
  } as ViewStyle,

  iconButton: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radii.round,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  // Play (idle) and pause (recording) share the same blue button
  mainButton: {
    width: sizes.controlMain,
    height: sizes.controlMain,
    borderRadius: radii.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.primary,
  } as ViewStyle,

  sideButton: {
    width: sizes.controlSide,
    height: sizes.controlSide,
    borderRadius: radii.round,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  logPanel: {
    height: sizes.logPanelHeight,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.panel,
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
  } as ViewStyle,

  // Model card (Live transcribe picker + Models list)
  modelCard: {
    default: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
    selected: { backgroundColor: colors.primaryTint, borderWidth: 1.5, borderColor: colors.primary },
    confirmDelete: { backgroundColor: colors.dangerBg, borderWidth: 1.5, borderColor: colors.dangerCardBorder },
    notDownloaded: {
      backgroundColor: colors.surfaceGone,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      borderColor: colors.borderDashed,
    },
  } satisfies Record<string, ViewStyle>,

  // Status chips
  chip: {
    base: { borderRadius: radii.chip, paddingVertical: 3, paddingHorizontal: 8 } as ViewStyle,
    active: { backgroundColor: colors.successBg } as ViewStyle,
    activeText: { color: colors.successText } as TextStyle,
    ready: { backgroundColor: colors.surfaceMuted } as ViewStyle,
    readyText: { color: colors.textMuted } as TextStyle,
  },

  // Buttons used in the delete flow
  deleteIconButton: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radii.round,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    backgroundColor: colors.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  confirmCancel: {
    flex: 1,
    height: 44,
    borderRadius: radii.button,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  confirmDelete: {
    flex: 1,
    height: 44,
    borderRadius: radii.button,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  downloadButton: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: radii.button,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  } as ViewStyle,
};

/* Engine-log dot colors by state */
export const logDot = {
  active: colors.success,
  idle: colors.dotIdle,
  info: colors.dotInfo,
} as const;

const theme = { colors, waveform, fonts, typography, spacing, radii, sizes, shadows, components, logDot };
export type Theme = typeof theme;
export default theme;