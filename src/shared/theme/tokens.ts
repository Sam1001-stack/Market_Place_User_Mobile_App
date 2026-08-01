/** Vendora design tokens — forest commerce palette */
export const colors = {
  brand: {
    50: '#E8F5F0',
    100: '#C5E8DB',
    200: '#9AD6C0',
    300: '#5FBA97',
    400: '#2F9A72',
    500: '#0D7A54',
    600: '#0B6345',
    700: '#0A4F38',
    800: '#0D3B2E',
    900: '#082820',
  },
  accent: {
    50: '#FFF4ED',
    100: '#FFE4D1',
    200: '#FFC9A3',
    300: '#FFA66B',
    400: '#FF8538',
    500: '#FF6B1A',
    600: '#E8550A',
    700: '#C04408',
    800: '#9A370C',
    900: '#7C2F0E',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F7F8FA',
    100: '#EEF0F3',
    200: '#E2E5EA',
    300: '#C8CDD5',
    400: '#9AA3B0',
    500: '#6B7585',
    600: '#4A5260',
    700: '#323842',
    800: '#1F242C',
    900: '#12151A',
  },
  semantic: {
    success: '#159F5C',
    successSoft: '#E6F7EF',
    warning: '#D97706',
    warningSoft: '#FEF3C7',
    error: '#DC2626',
    errorSoft: '#FEE2E2',
    info: '#2563EB',
    infoSoft: '#DBEAFE',
  },
  overlay: 'rgba(18, 21, 26, 0.45)',
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const radii = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  '2xl': 24,
  full: 999,
} as const;

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  lineHeight: {
    tight: 1.2,
    snug: 1.35,
    normal: 1.5,
    relaxed: 1.65,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#12151A',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#12151A',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#12151A',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};

export const duration = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;

export const tokens = {
  colors,
  spacing,
  radii,
  typography,
  shadows,
  duration,
} as const;

export type ColorScheme = 'light' | 'dark';

export const lightTheme = {
  mode: 'light' as const,
  colors: {
    background: colors.neutral[50],
    surface: colors.neutral[0],
    surfaceElevated: colors.neutral[0],
    surfaceMuted: colors.neutral[100],
    border: colors.neutral[200],
    borderStrong: colors.neutral[300],
    text: colors.neutral[900],
    textSecondary: colors.neutral[600],
    textMuted: colors.neutral[400],
    textInverse: colors.neutral[0],
    primary: colors.brand[800],
    primaryMuted: colors.brand[50],
    accent: colors.accent[500],
    accentMuted: colors.accent[50],
    success: colors.semantic.success,
    warning: colors.semantic.warning,
    error: colors.semantic.error,
    info: colors.semantic.info,
    tabBar: colors.neutral[0],
    tabInactive: colors.neutral[400],
    overlay: colors.overlay,
    skeleton: colors.neutral[200],
    skeletonHighlight: colors.neutral[100],
  },
};

export const darkTheme = {
  mode: 'dark' as const,
  colors: {
    background: colors.neutral[900],
    surface: colors.neutral[800],
    surfaceElevated: colors.neutral[700],
    surfaceMuted: colors.neutral[800],
    border: colors.neutral[700],
    borderStrong: colors.neutral[600],
    text: colors.neutral[50],
    textSecondary: colors.neutral[300],
    textMuted: colors.neutral[500],
    textInverse: colors.neutral[900],
    primary: colors.brand[300],
    primaryMuted: colors.brand[900],
    accent: colors.accent[400],
    accentMuted: colors.accent[900],
    success: colors.semantic.success,
    warning: colors.semantic.warning,
    error: colors.semantic.error,
    info: colors.semantic.info,
    tabBar: colors.neutral[800],
    tabInactive: colors.neutral[500],
    overlay: colors.overlay,
    skeleton: colors.neutral[700],
    skeletonHighlight: colors.neutral[600],
  },
};

export type AppTheme = typeof lightTheme | typeof darkTheme;
