export const colors = {
  background: '#F7F4EF',
  backgroundWarm: '#F0EBE3',
  surface: '#FFFFFF',
  surfaceElevated: '#FDFCFA',

  textPrimary: '#1A2E1A',
  textSecondary: '#5C6B5C',
  textMuted: '#8A968A',

  accent: '#2D5A3D',
  accentLight: '#4A7C59',
  accentMuted: '#A8C5B0',
  sage: '#7A9E7E',
  lime: '#C5D86D',

  border: '#E8E4DC',
  borderLight: '#F0EDE6',

  heatBlue: 'rgba(59, 130, 246, 0.45)',
  heatTeal: 'rgba(20, 184, 166, 0.5)',
  heatGreen: 'rgba(34, 197, 94, 0.55)',

  shadow: 'rgba(26, 46, 26, 0.08)',
  overlay: 'rgba(26, 46, 26, 0.04)',

  error: '#C45C5C',
  errorBg: '#FDF0F0',
  warning: '#B8860B',
  success: '#2D5A3D',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999,
};

export const typography = {
  hero: {
    fontSize: 48,
    fontWeight: '700' as const,
    letterSpacing: -1.5,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.3,
  },
  label: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
};

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 4,
  },
  soft: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
};
