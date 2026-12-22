export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  mode: ThemeMode;
  primary: string;
  primaryActive: string;
  primarySubtle: string;
  primaryBorder: string;
  onPrimary: string;
  background: string;
  surface: string;
  elevatedSurface: string;
  textPrimary: string;
  textSecondary: string;
  placeholder: string;
  border: string;
  error: string;
  errorSubtle: string;
  warning: string;
  warningSubtle: string;
}

const SHARED_ACCENT = {
  primary: '#16A34A',
  primaryActive: '#22C55E',
  onPrimary: '#FFFFFF',
} as const;

export const LightThemeColors: ThemeColors = {
  mode: 'light',
  ...SHARED_ACCENT,
  primarySubtle: 'rgba(22, 163, 74, 0.10)',
  primaryBorder: 'rgba(22, 163, 74, 0.28)',
  background: '#F5F5F0',
  surface: '#FFFFFF',
  elevatedSurface: '#F9FAF8',
  textPrimary: '#111813',
  textSecondary: '#4B5563',
  placeholder: '#9CA3AF',
  border: '#E2E5DF',
  error: '#DC2626',
  errorSubtle: 'rgba(220, 38, 38, 0.08)',
  warning: '#D97706',
  warningSubtle: 'rgba(217, 119, 6, 0.10)',
};

export const DarkThemeColors: ThemeColors = {
  mode: 'dark',
  ...SHARED_ACCENT,
  primarySubtle: 'rgba(22, 163, 74, 0.16)',
  primaryBorder: 'rgba(34, 197, 94, 0.35)',
  background: '#0A0F0C',
  surface: '#141C16',
  elevatedSurface: '#19231B',
  textPrimary: '#F5F5F0',
  textSecondary: '#9CA3AF',
  placeholder: '#6B7280',
  border: '#243026',
  error: '#F87171',
  errorSubtle: 'rgba(248, 113, 113, 0.12)',
  warning: '#FBBF24',
  warningSubtle: 'rgba(251, 191, 36, 0.12)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 14,
  xl: 18,
  full: 9999,
} as const;

export const MaxContentWidth = 480;
