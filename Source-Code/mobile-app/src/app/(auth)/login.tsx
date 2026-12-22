import { useRouter } from 'expo-router';
import { Lock, Mail, Phone, Smartphone } from 'lucide-react-native';
import React, { type ComponentRef, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/BrandMark';
import { FormInput } from '@/components/FormInput';
import { GoogleGlyph } from '@/components/GoogleGlyph';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ThemedDialogModal } from '@/components/ThemedDialogModal';
import { ThemeToggleButton } from '@/components/ThemeToggleButton';
import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

interface LoginErrors {
  identifier?: string;
  password?: string;
}

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signInWithCredentials, signInWithOtp, signInWithGoogle, isSubmitting } = useAuth();

  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  // Modal states for cross-platform Forgot Password & OTP demo flows
  const [forgotModalVisible, setForgotModalVisible] = useState(false);
  const [resetTarget, setResetTarget] = useState('');
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);

  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otpPhone, setOtpPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpError, setOtpError] = useState<string | undefined>(undefined);

  const validateForm = (): boolean => {
    const nextErrors: LoginErrors = {};
    const trimmedIdentifier = identifier.trim();

    if (!trimmedIdentifier) {
      nextErrors.identifier = 'Please enter your phone number or email';
    } else if (trimmedIdentifier.includes('@')) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedIdentifier)) {
        nextErrors.identifier = 'Enter a valid email address';
      }
    } else {
      const digits = trimmedIdentifier.replace(/\D/g, '');
      if (digits.length < 10) {
        nextErrors.identifier = 'Enter a valid 10-digit phone number or email';
      }
    }

    if (!password) {
      nextErrors.password = 'Please enter your password';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }
    // Mock auth updates AuthContext; RootLayout Stack.Protected switches to /(tabs).
    await signInWithCredentials(identifier, password);
  };

  const handleOpenForgotModal = () => {
    setResetTarget(identifier.trim());
    setResetFeedback(null);
    setForgotModalVisible(true);
  };

  const handleSendResetLink = () => {
    if (!resetTarget.trim()) {
      setResetFeedback('Please enter your registered phone number or email first.');
      return;
    }
    setResetFeedback(
      `Mock password reset instructions prepared for ${resetTarget.trim()}. Connect Firebase Auth sendPasswordResetEmail() when ready.`
    );
  };

  const handleOpenOtpModal = () => {
    const digitsFromIdentifier = identifier.replace(/\D/g, '').slice(-10);
    setOtpPhone(digitsFromIdentifier);
    setOtpCode('');
    setOtpSent(false);
    setOtpError(undefined);
    setOtpModalVisible(true);
  };

  const handleOtpSubmit = async () => {
    const cleanDigits = otpPhone.replace(/\D/g, '');
    if (cleanDigits.length !== 10) {
      setOtpError('Enter a valid 10-digit mobile number');
      return;
    }
    if (!otpSent) {
      setOtpError(undefined);
      setOtpSent(true);
      return;
    }
    if (otpCode.trim().length < 4) {
      setOtpError('Enter the 6-digit OTP code (demo: 123456)');
      return;
    }
    setOtpError(undefined);
    setOtpModalVisible(false);
    await signInWithOtp(cleanDigits, otpCode.trim());
  };

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.innerContainer}>
            {/* Top Bar */}
            <View style={styles.topBar}>
              <ThemeToggleButton />
            </View>

            {/* App Header */}
            <View style={styles.brandSection}>
              <BrandMark />
            </View>

            {/* Welcome Heading */}
            <View style={styles.headingSection}>
              <Text style={[styles.heading, { color: colors.textPrimary }]}>Welcome Back</Text>
              <Text style={[styles.subheading, { color: colors.textSecondary }]}>
                Log in to monitor your farm zones
              </Text>
            </View>

            {/* Form */}
            <View style={styles.formSection}>
              <FormInput
                label="Phone or Email"
                icon={Mail}
                placeholder="Enter phone or email"
                value={identifier}
                onChangeText={(value) => {
                  setIdentifier(value);
                  if (errors.identifier) {
                    setErrors((prev) => ({ ...prev, identifier: undefined }));
                  }
                }}
                error={errors.identifier}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />

              <FormInput
                inputRef={passwordInputRef}
                label="Password"
                icon={Lock}
                placeholder="Enter your password"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                error={errors.password}
                isPassword
                autoCapitalize="none"
                autoComplete="password"
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />

              <View style={styles.forgotRow}>
                <Pressable
                  onPress={handleOpenForgotModal}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Forgot Password">
                  {({ pressed }) => (
                    <Text
                      style={[
                        styles.forgotLink,
                        { color: pressed ? colors.primaryActive : colors.primary },
                      ]}>
                      Forgot Password?
                    </Text>
                  )}
                </Pressable>
              </View>

              <View style={styles.submitWrapper}>
                <PrimaryButton
                  title="Log In"
                  onPress={handleLogin}
                  loading={isSubmitting}
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.textSecondary }]}>
                Or log in with
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            {/* Alternative Auth Buttons */}
            <View style={styles.altButtonsRow}>
              <Pressable
                onPress={handleOpenOtpModal}
                disabled={isSubmitting}
                accessibilityRole="button"
                accessibilityLabel="Log in with OTP"
                style={({ pressed }) => [
                  styles.outlinedButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: pressed ? colors.primary : colors.border,
                    opacity: isSubmitting ? 0.7 : 1,
                  },
                ]}>
                <Smartphone size={18} color={colors.primary} strokeWidth={2} />
                <Text style={[styles.outlinedButtonText, { color: colors.textPrimary }]}>
                  OTP
                </Text>
              </Pressable>

              <Pressable
                onPress={handleGoogleSignIn}
                disabled={isSubmitting}
                accessibilityRole="button"
                accessibilityLabel="Log in with Google"
                style={({ pressed }) => [
                  styles.outlinedButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: pressed ? colors.primary : colors.border,
                    opacity: isSubmitting ? 0.7 : 1,
                  },
                ]}>
                <GoogleGlyph size={18} />
                <Text style={[styles.outlinedButtonText, { color: colors.textPrimary }]}>
                  Google
                </Text>
              </Pressable>
            </View>

            {/* Footer Link */}
            <View style={styles.footerRow}>
              <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                Don&apos;t have an account?{' '}
              </Text>
              <Pressable
                onPress={() => router.push('/(auth)/signup')}
                hitSlop={8}
                accessibilityRole="link"
                accessibilityLabel="Sign Up">
                {({ pressed }) => (
                  <Text
                    style={[
                      styles.footerLink,
                      { color: pressed ? colors.primaryActive : colors.primary },
                    ]}>
                    Sign Up
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Modal */}
      <ThemedDialogModal
        visible={forgotModalVisible}
        title="Reset Password"
        onClose={() => setForgotModalVisible(false)}>
        <Text style={[styles.modalDescription, { color: colors.textSecondary }]}>
          Enter your registered phone number or email to receive recovery instructions for your
          Smart Irrigation account.
        </Text>
        <FormInput
          label="Phone or Email"
          icon={Mail}
          placeholder="Enter phone or email"
          value={resetTarget}
          onChangeText={(text) => {
            setResetTarget(text);
            setResetFeedback(null);
          }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        {resetFeedback ? (
          <Text style={[styles.feedbackText, { color: colors.primary }]}>{resetFeedback}</Text>
        ) : null}
        <PrimaryButton title="Send Reset Link" onPress={handleSendResetLink} />
      </ThemedDialogModal>

      {/* OTP Login Modal */}
      <ThemedDialogModal
        visible={otpModalVisible}
        title="OTP Verification"
        onClose={() => setOtpModalVisible(false)}>
        <Text style={[styles.modalDescription, { color: colors.textSecondary }]}>
          {otpSent
            ? 'Enter the 6-digit verification code sent to +91 ' + otpPhone + ' (demo: 123456).'
            : 'Enter your 10-digit mobile number to receive a one-time login code.'}
        </Text>
        <FormInput
          label="Mobile Number"
          icon={Phone}
          prefixText="+91"
          placeholder="Enter 10-digit number"
          value={otpPhone}
          onChangeText={(text) => {
            setOtpPhone(text.replace(/\D/g, '').slice(0, 10));
            setOtpError(undefined);
          }}
          keyboardType="phone-pad"
          maxLength={10}
          editable={!otpSent}
          error={!otpSent ? otpError : undefined}
        />
        {otpSent ? (
          <FormInput
            label="6-Digit OTP"
            icon={Lock}
            placeholder="e.g. 123456"
            value={otpCode}
            onChangeText={(text) => {
              setOtpCode(text.replace(/\D/g, '').slice(0, 6));
              setOtpError(undefined);
            }}
            keyboardType="number-pad"
            maxLength={6}
            error={otpError}
          />
        ) : null}
        <PrimaryButton
          title={otpSent ? 'Verify & Log In' : 'Send OTP'}
          onPress={handleOtpSubmit}
          loading={isSubmitting}
        />
      </ThemedDialogModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  brandSection: {
    marginBottom: Spacing.xl,
  },
  headingSection: {
    marginBottom: Spacing.xl,
    gap: 4,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  subheading: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  },
  formSection: {
    gap: Spacing.lg,
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -6,
  },
  forgotLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  submitWrapper: {
    marginTop: Spacing.xs,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 13,
    fontWeight: '500',
  },
  altButtonsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  outlinedButton: {
    flex: 1,
    height: 48,
    borderRadius: Radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  outlinedButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.xxl,
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '400',
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
  },
  modalDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  feedbackText: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 19,
  },
});
