import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Lock, MapPin, Phone, User } from 'lucide-react-native';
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

import { FormInput } from '@/components/FormInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ThemedDialogModal } from '@/components/ThemedDialogModal';
import { ThemeToggleButton } from '@/components/ThemeToggleButton';
import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

interface SignUpErrors {
  fullName?: string;
  phone?: string;
  farmLocation?: string;
  password?: string;
  terms?: string;
}

export default function SignUpScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signUp, isSubmitting } = useAuth();

  const phoneInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const locationInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [farmLocation, setFarmLocation] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [legalModalTitle, setLegalModalTitle] = useState<string | null>(null);

  const navigateBackToLogin = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(auth)/login');
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: SignUpErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name';
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number';
    }

    if (!farmLocation.trim()) {
      nextErrors.farmLocation = 'Please enter your farm location or village';
    }

    if (!password) {
      nextErrors.password = 'Please create a password';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (!acceptedTerms) {
      nextErrors.terms = 'Please accept the Terms of Service & Privacy Policy';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }
    // Mock account creation updates AuthContext; RootLayout Stack.Protected enters /(tabs).
    await signUp({
      fullName,
      phone,
      farmLocation,
      password,
    });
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
              <Pressable
                onPress={navigateBackToLogin}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                style={({ pressed }) => [
                  styles.backButton,
                  {
                    backgroundColor: colors.surface,
                    borderColor: pressed ? colors.primaryActive : colors.border,
                  },
                  pressed && styles.pressed,
                ]}>
                <ArrowLeft size={19} color={colors.textPrimary} strokeWidth={2} />
              </Pressable>

              <ThemeToggleButton />
            </View>

            {/* Heading */}
            <View style={styles.headingSection}>
              <Text style={[styles.heading, { color: colors.textPrimary }]}>Create Account</Text>
              <Text style={[styles.subheading, { color: colors.textSecondary }]}>
                Start managing your smart farm
              </Text>
            </View>

            {/* Form Fields */}
            <View style={styles.formSection}>
              <FormInput
                label="Full Name"
                icon={User}
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={(value) => {
                  setFullName(value);
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                error={errors.fullName}
                autoCapitalize="words"
                autoComplete="name"
                returnKeyType="next"
                onSubmitEditing={() => phoneInputRef.current?.focus()}
              />

              <FormInput
                inputRef={phoneInputRef}
                label="Phone Number"
                icon={Phone}
                prefixText="+91"
                placeholder="Enter 10-digit number"
                value={phone}
                onChangeText={(value) => {
                  const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
                  setPhone(digitsOnly);
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
                error={errors.phone}
                keyboardType="phone-pad"
                maxLength={10}
                returnKeyType="next"
                onSubmitEditing={() => locationInputRef.current?.focus()}
              />

              <FormInput
                inputRef={locationInputRef}
                label="Farm Location / Village"
                icon={MapPin}
                placeholder="e.g. Khamgaon, Maharashtra"
                value={farmLocation}
                onChangeText={(value) => {
                  setFarmLocation(value);
                  if (errors.farmLocation) {
                    setErrors((prev) => ({ ...prev, farmLocation: undefined }));
                  }
                }}
                error={errors.farmLocation}
                autoCapitalize="words"
                returnKeyType="next"
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />

              <FormInput
                inputRef={passwordInputRef}
                label="Password"
                icon={Lock}
                placeholder="Create a strong password"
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
                autoComplete="new-password"
                returnKeyType="done"
                onSubmitEditing={handleSignUp}
              />

              {/* Terms Checkbox */}
              <View style={styles.termsWrapper}>
                <View style={styles.checkboxRow}>
                  <Pressable
                    onPress={() => {
                      setAcceptedTerms((prev) => !prev);
                      if (errors.terms) {
                        setErrors((prev) => ({ ...prev, terms: undefined }));
                      }
                    }}
                    hitSlop={8}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: acceptedTerms }}
                    accessibilityLabel="I agree to Terms of Service and Privacy Policy"
                    style={[
                      styles.checkboxBox,
                      {
                        backgroundColor: acceptedTerms ? colors.primary : colors.surface,
                        borderColor: errors.terms
                          ? colors.error
                          : acceptedTerms
                            ? colors.primary
                            : colors.border,
                      },
                    ]}>
                    {acceptedTerms ? (
                      <Check size={14} color={colors.onPrimary} strokeWidth={3} />
                    ) : null}
                  </Pressable>

                  <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                    I agree to{' '}
                    <Text
                      onPress={() => setLegalModalTitle('Terms of Service')}
                      style={[styles.termsLink, { color: colors.primary }]}>
                      Terms of Service
                    </Text>{' '}
                    &amp;{' '}
                    <Text
                      onPress={() => setLegalModalTitle('Privacy Policy')}
                      style={[styles.termsLink, { color: colors.primary }]}>
                      Privacy Policy
                    </Text>
                  </Text>
                </View>

                {errors.terms ? (
                  <Text style={[styles.errorText, { color: colors.error }]}>{errors.terms}</Text>
                ) : null}
              </View>

              <View style={styles.submitWrapper}>
                <PrimaryButton
                  title="Create Account"
                  onPress={handleSignUp}
                  loading={isSubmitting}
                />
              </View>
            </View>

            {/* Footer Link */}
            <View style={styles.footerRow}>
              <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                Already have an account?{' '}
              </Text>
              <Pressable
                onPress={navigateBackToLogin}
                hitSlop={8}
                accessibilityRole="link"
                accessibilityLabel="Log In">
                {({ pressed }) => (
                  <Text
                    style={[
                      styles.footerLink,
                      { color: pressed ? colors.primaryActive : colors.primary },
                    ]}>
                    Log In
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <ThemedDialogModal
        visible={legalModalTitle !== null}
        title={legalModalTitle ?? ''}
        onClose={() => setLegalModalTitle(null)}>
        <Text style={[styles.modalBody, { color: colors.textSecondary }]}>
          {legalModalTitle === 'Terms of Service'
            ? 'Smart Irrigation (Capstone Project T02) lets you monitor and control your ESP32 4-channel irrigation controller (Pumpset, Drip Line, Sprinkler, Direct Pipe) and connected field sensors.'
            : 'Sensor readings from your capacitive soil moisture probes, DHT11 temperature/humidity module, and FC-37 rain sensor are synced securely via Firebase Realtime Database solely for farm automation.'}
        </Text>
        <PrimaryButton title="Close" onPress={() => setLegalModalTitle(null)} />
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
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  backButton: {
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
  termsWrapper: {
    gap: 6,
    marginTop: 2,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  termsLink: {
    fontWeight: '600',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
  },
  submitWrapper: {
    marginTop: Spacing.xs,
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
  modalBody: {
    fontSize: 14,
    lineHeight: 21,
  },
});
