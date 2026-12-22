import { Moon, Sun } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { Radii } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleButtonProps {
  style?: StyleProp<ViewStyle>;
}

export function ThemeToggleButton({ style }: ThemeToggleButtonProps) {
  const { isDark, colors, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.surface,
          borderColor: pressed ? colors.primaryActive : colors.border,
        },
        pressed && styles.pressed,
        style,
      ]}>
      {isDark ? (
        <Sun size={19} color={colors.primaryActive} strokeWidth={2} />
      ) : (
        <Moon size={19} color={colors.textPrimary} strokeWidth={2} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
});
