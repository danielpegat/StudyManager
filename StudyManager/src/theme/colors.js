// Study Manager - Material Design 3 Color System (Digital Sanctuary Theme)
// Light theme based on Google Stitch design

export const colors = {
  // Primary (Blue)
  primary: '#004AC6',
  primaryContainer: '#2563EB',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#EEEFFF',
  primaryFixed: '#DBE1FF',
  primaryFixedDim: '#B4C5FF',
  onPrimaryFixed: '#00174B',
  onPrimaryFixedVariant: '#003EA8',
  inversePrimary: '#B4C5FF',

  // Secondary (Purple)
  secondary: '#6B38D4',
  secondaryContainer: '#8455EF',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#FFFBFF',
  secondaryFixed: '#E9DDFF',
  secondaryFixedDim: '#D0BCFF',
  onSecondaryFixed: '#23005C',
  onSecondaryFixedVariant: '#5516BE',

  // Tertiary (Green)
  tertiary: '#006242',
  tertiaryContainer: '#007D55',
  onTertiary: '#FFFFFF',
  onTertiaryContainer: '#BDFFDB',
  tertiaryFixed: '#6FFBBE',
  tertiaryFixedDim: '#4EDEA3',
  onTertiaryFixed: '#002113',
  onTertiaryFixedVariant: '#005236',

  // Error
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  onError: '#FFFFFF',
  onErrorContainer: '#93000A',

  // Surface (Light Theme)
  surface: '#F7F9FB',
  surfaceBright: '#F7F9FB',
  surfaceDim: '#D8DADC',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F2F4F6',
  surfaceContainer: '#ECEEF0',
  surfaceContainerHigh: '#E6E8EA',
  surfaceContainerHighest: '#E0E3E5',
  surfaceVariant: '#E0E3E5',
  surfaceTint: '#0053DB',

  // On Surface
  onSurface: '#191C1E',
  onSurfaceVariant: '#434655',
  onBackground: '#191C1E',

  // Outline
  outline: '#737686',
  outlineVariant: '#C3C6D7',

  // Inverse
  inverseSurface: '#2D3133',
  inverseOnSurface: '#EFF1F3',

  // Background
  background: '#F7F9FB',

  // Utility
  white: '#FFFFFF',
  black: '#000000',
  shadow: 'rgba(0, 74, 198, 0.04)',
  shadowMd: 'rgba(0, 74, 198, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.3)',

  // Transparent with alpha
  primaryAlpha10: 'rgba(0, 74, 198, 0.10)',
  primaryAlpha20: 'rgba(0, 74, 198, 0.20)',
};

// Category colors mapped to M3 tokens
export const categoryColors = {
  escuela: {
    bg: colors.tertiaryFixed,
    text: colors.onTertiaryFixed,
    accent: colors.tertiary,
    icon: 'school',
  },
  trabajo: {
    bg: colors.primaryFixed,
    text: colors.onPrimaryFixed,
    accent: colors.primary,
    icon: 'briefcase',
  },
  personal: {
    bg: colors.secondaryFixed,
    text: colors.onSecondaryFixed,
    accent: colors.secondary,
    icon: 'heart',
  },
};

export const priorityColors = {
  alta: colors.error,
  media: '#F59E0B',
  baja: colors.tertiary,
};
