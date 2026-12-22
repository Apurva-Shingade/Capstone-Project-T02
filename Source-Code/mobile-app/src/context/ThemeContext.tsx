import * as SystemUI from 'expo-system-ui';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import { Appearance, Platform } from 'react-native';

import {
  DarkThemeColors,
  LightThemeColors,
  type ThemeColors,
  type ThemeMode,
} from '@/constants/theme';

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
  setThemeMode: (nextMode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
}

function subscribeColorScheme(listener: () => void): () => void {
  const subscription = Appearance.addChangeListener(listener);
  return () => subscription.remove();
}

function getClientColorScheme(): ThemeMode {
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
}

function getServerColorScheme(): ThemeMode {
  return 'light';
}

export function ThemeProvider({ children, initialMode }: ThemeProviderProps) {
  const systemMode = useSyncExternalStore(
    subscribeColorScheme,
    getClientColorScheme,
    getServerColorScheme
  );
  const [overrideMode, setOverrideMode] = useState<ThemeMode | undefined>(initialMode);
  const mode = overrideMode ?? systemMode;

  const colors = mode === 'dark' ? DarkThemeColors : LightThemeColors;
  const isDark = mode === 'dark';

  useEffect(() => {
    if (Platform.OS === 'web') {
      return;
    }
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => {
      // Ignore platforms that do not support dynamic root background updates.
    });
  }, [colors.background]);

  const toggleTheme = useCallback(() => {
    setOverrideMode((prev) => {
      const current = prev ?? getClientColorScheme();
      return current === 'dark' ? 'light' : 'dark';
    });
  }, []);

  const setThemeMode = useCallback((nextMode: ThemeMode) => {
    setOverrideMode(nextMode);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark,
      colors,
      toggleTheme,
      setThemeMode,
    }),
    [mode, isDark, colors, toggleTheme, setThemeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
