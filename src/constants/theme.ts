export const Colors = {
  navy: '#1A213D',
  navyDeep: '#0A1931',
  black: '#000000',
  white: '#FFFFFF',
  text: '#FFFFFF',
  textSecondary: '#A8A8B3',
  textMuted: '#8E8E93',
  input: 'rgba(255,255,255,0.08)',
  inputSolid: '#2C2C2E',
  card: '#1C1C1E',
  cardElevated: '#2C2C2E',
  border: 'rgba(255,255,255,0.16)',
  disabled: '#48484A',
  disabledText: '#1C1C1E',
  accent: '#3B82F6',
  selected: '#2563EB',
  success: '#5EEAD4',
  link: '#60A5FA',
  avatar: '#2563EB',
  homeAvatar: '#E8B923',
  tabBar: '#141416',
  tabActive: '#3A3A3C',
} as const;

export const Gradient = [Colors.navy, Colors.black] as const;

export const Radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Space = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;
