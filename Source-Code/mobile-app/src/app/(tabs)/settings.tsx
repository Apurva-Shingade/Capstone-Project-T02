import { LogOut, MapPin, Moon, ShieldCheck, Sun, User } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.innerContainer}>
          <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>
            Profile &amp; Settings
          </Text>

          {/* Single Day / Night Mode Button */}
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>APPEARANCE</Text>
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}>
            <View style={styles.rowBetween}>
              <View style={styles.rowLeft}>
                <View
                  style={[
                    styles.iconPill,
                    {
                      backgroundColor: colors.primarySubtle,
                      borderColor: colors.primaryBorder,
                    },
                  ]}>
                  {isDark ? (
                    <Moon size={18} color={colors.primaryActive} strokeWidth={2} />
                  ) : (
                    <Sun size={18} color={colors.primary} strokeWidth={2} />
                  )}
                </View>
                <View style={styles.textColumn}>
                  <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                    {isDark ? 'Night Mode Active' : 'Day Mode Active'}
                  </Text>
                  <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>
                    {isDark ? 'Deep black farm theme' : 'High-contrast daylight theme'}
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={toggleTheme}
                accessibilityRole="button"
                accessibilityLabel={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
                style={({ pressed }) => [
                  styles.themeModeButton,
                  {
                    backgroundColor: pressed ? colors.primaryActive : colors.primary,
                  },
                ]}>
                {isDark ? (
                  <Sun size={15} color={colors.onPrimary} strokeWidth={2.2} />
                ) : (
                  <Moon size={15} color={colors.onPrimary} strokeWidth={2.2} />
                )}
                <Text style={[styles.themeModeButtonText, { color: colors.onPrimary }]}>
                  {isDark ? 'Day Mode' : 'Night Mode'}
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Account Card */}
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>ACCOUNT</Text>
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}>
            <View style={styles.infoRow}>
              <User size={18} color={colors.primary} strokeWidth={2} />
              <View style={styles.textColumn}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                  {user?.fullName ?? 'Farm Operator'}
                </Text>
                <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>
                  {user?.identifier ?? '+91 9876543210'}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.infoRow}>
              <MapPin size={18} color={colors.primary} strokeWidth={2} />
              <View style={styles.textColumn}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                  Farm Location
                </Text>
                <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>
                  {user?.farmLocation ?? 'Khamgaon, Maharashtra'}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <View style={styles.infoRow}>
              <ShieldCheck size={18} color={colors.primary} strokeWidth={2} />
              <View style={styles.textColumn}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                  System Node
                </Text>
                <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>
                  Capstone T02 • ESP32 + Firebase RTDB (Mock Auth)
                </Text>
              </View>
            </View>
          </View>

          {/* Sign Out */}
          <Pressable
            onPress={signOut}
            accessibilityRole="button"
            accessibilityLabel="Log Out"
            style={({ pressed }) => [
              styles.logoutButton,
              {
                backgroundColor: colors.errorSubtle,
                borderColor: colors.error,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <LogOut size={18} color={colors.error} strokeWidth={2.1} />
            <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.4,
    marginBottom: Spacing.xs,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginTop: Spacing.sm,
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  iconPill: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeModeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.full,
  },
  themeModeButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  rowSubtitle: {
    fontSize: 13,
    fontWeight: '400',
  },
  divider: {
    height: 1,
  },
  logoutButton: {
    marginTop: Spacing.lg,
    height: 50,
    borderRadius: Radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
