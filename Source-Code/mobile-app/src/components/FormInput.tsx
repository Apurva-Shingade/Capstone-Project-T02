import { Eye, EyeOff, type LucideIcon } from 'lucide-react-native';
import React, { type ComponentRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

interface FormInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  icon: LucideIcon;
  prefixText?: string;
  error?: string;
  isPassword?: boolean;
  inputRef?: React.Ref<ComponentRef<typeof TextInput>>;
}

export function FormInput({
  label,
  icon: Icon,
  prefixText,
  error,
  isPassword = false,
  inputRef,
  onFocus,
  onBlur,
  ...textInputProps
}: FormInputProps) {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hasError = Boolean(error);
  const borderColor = hasError
    ? colors.error
    : isFocused
      ? colors.primary
      : colors.border;

  const iconColor = hasError
    ? colors.error
    : isFocused
      ? colors.primary
      : colors.textSecondary;

  return (
    <View style={styles.fieldGroup}>
      <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor,
            borderWidth: isFocused || hasError ? 1.5 : 1,
          },
        ]}>
        <Icon size={18} color={iconColor} strokeWidth={2} />

        {prefixText ? (
          <View style={[styles.prefixWrapper, { borderRightColor: colors.border }]}>
            <Text style={[styles.prefixText, { color: colors.textPrimary }]}>{prefixText}</Text>
          </View>
        ) : null}

        <TextInput
          ref={inputRef}
          placeholderTextColor={colors.placeholder}
          selectionColor={colors.primary}
          cursorColor={colors.primary}
          secureTextEntry={isPassword && !showPassword}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, { color: colors.textPrimary }]}
          {...textInputProps}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            style={styles.eyeButton}>
            {showPassword ? (
              <EyeOff size={18} color={colors.textSecondary} strokeWidth={2} />
            ) : (
              <Eye size={18} color={colors.textSecondary} strokeWidth={2} />
            )}
          </Pressable>
        ) : null}
      </View>

      {hasError ? (
        <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  inputContainer: {
    height: 52,
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  prefixWrapper: {
    paddingRight: 10,
    borderRightWidth: 1,
    justifyContent: 'center',
    height: 24,
  },
  prefixText: {
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    paddingVertical: 0,
    height: '100%',
  },
  eyeButton: {
    paddingLeft: Spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 1,
  },
});
