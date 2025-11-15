export type ThemeMode = 'light' | 'dark' | 'high-contrast';

export const theme = {
  colors: {
    light: {
      bg: '#FFFFFF',
      card: '#FFFFFF',
      text: '#0F172A',
      textSecondary: 'rgba(15, 23, 42, 0.7)',
      primary: '#6F7CF7',
      primarySoft: '#EAE6FF',
      accent: '#E6F0FF',
      border: 'rgba(0, 0, 0, 0.06)',
      success: '#16A34A',
      warning: '#F59E0B',
      danger: '#EF4444',
    },
    dark: {
      bg: '#151718',
      card: '#1F2937',
      text: '#ECEDEE',
      textSecondary: 'rgba(236, 237, 238, 0.7)',
      primary: '#8B9AFF',
      primarySoft: '#3A3480',
      accent: '#1E3A5F',
      border: 'rgba(255, 255, 255, 0.1)',
      success: '#22C55E',
      warning: '#FBBF24',
      danger: '#F87171',
    },
    'high-contrast': {
      bg: '#000000',
      card: '#1A1A1A',
      text: '#FFFFFF',
      textSecondary: '#CCCCCC',
      primary: '#FFFFFF',
      primarySoft: '#333333',
      accent: '#333333',
      border: '#FFFFFF',
      success: '#00FF00',
      warning: '#FFFF00',
      danger: '#FF0000',
    },
  },
  radii: {
    sm: 8,
    md: 14,
    lg: 20,
    xl: 24,
  },
  space: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 20,
    xl: 28,
    '2xl': 36,
  },
  shadow: {
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 2,
    },
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
  },
  touchTarget: {
    min: 44,
  },
} as const;

export function getThemeColors(mode: ThemeMode) {
  return theme.colors[mode];
}
