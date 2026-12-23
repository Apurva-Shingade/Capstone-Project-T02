import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from '@/context/AuthContext';
import { FarmProvider } from '@/context/FarmContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash screen was already prevented or unavailable on platform.
});

function RootNavigator() {
  const { colors, isDark } = useTheme();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {
      // Ignore on platforms where native splash hide is a no-op.
    });
  }, []);

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>

        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <FarmProvider>
            <RootNavigator />
          </FarmProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
