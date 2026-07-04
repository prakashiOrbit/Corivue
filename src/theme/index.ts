import { moderateScale, scale } from '../utils/responsive';

export const colors = {
  primary: '#E86B8A',
  primaryLight: '#F4A9B9',
  primaryDark: '#C94D6E',
  secondary: '#F4A261',
  accent: '#2A9D8F',
  background: '#FFF5F7',
  backgroundDark: '#1A1A2E',
  surface: '#FFFFFF',
  surfaceDark: '#2D2D44',
  text: '#1A1A2E',
  textDark: '#F5F5FA',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#F3D4DC',
  borderDark: '#3D3D5C',
  error: '#E63946',
  success: '#2A9D8F',
  warning: '#F4A261',
  chartTemp: '#E86B8A',
  chartPh: '#2A9D8F',
  chartLine: '#A78BFA',
  phase: {
    menstrual: '#E86B8A',
    follicular: '#F4A261',
    ovulation: '#2A9D8F',
    luteal: '#A78BFA',
  },
  overlay: 'rgba(0,0,0,0.5)',
  white: '#FFFFFF',
  black: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const rSpacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(16),
  lg: scale(24),
  xl: scale(32),
  xxl: scale(48),
};

export const rBorderRadius = {
  sm: scale(6),
  md: scale(12),
  lg: scale(20),
  xl: scale(28),
  full: 9999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700', lineHeight: 34 },
  h2: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 22 },
  bodyBold: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '400', lineHeight: 18 },
  captionBold: { fontSize: 13, fontWeight: '600', lineHeight: 18 },
  small: { fontSize: 11, fontWeight: '400', lineHeight: 16 },
  button: { fontSize: 16, fontWeight: '600', lineHeight: 20 },
} as const;

export const rTypography = {
  h1: { fontSize: moderateScale(28), fontWeight: '700' as const, lineHeight: moderateScale(34) },
  h2: { fontSize: moderateScale(22), fontWeight: '700' as const, lineHeight: moderateScale(28) },
  h3: { fontSize: moderateScale(18), fontWeight: '600' as const, lineHeight: moderateScale(24) },
  body: { fontSize: moderateScale(16), fontWeight: '400' as const, lineHeight: moderateScale(22) },
  bodyBold: { fontSize: moderateScale(16), fontWeight: '600' as const, lineHeight: moderateScale(22) },
  caption: { fontSize: moderateScale(13), fontWeight: '400' as const, lineHeight: moderateScale(18) },
  captionBold: { fontSize: moderateScale(13), fontWeight: '600' as const, lineHeight: moderateScale(18) },
  small: { fontSize: moderateScale(11), fontWeight: '400' as const, lineHeight: moderateScale(16) },
  button: { fontSize: moderateScale(16), fontWeight: '600' as const, lineHeight: moderateScale(20) },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
} as const;

export const darkColors = {
  ...colors,
  background: colors.backgroundDark,
  surface: colors.surfaceDark,
  text: colors.textDark,
  textSecondary: '#9CA3AF',
  border: colors.borderDark,
};
