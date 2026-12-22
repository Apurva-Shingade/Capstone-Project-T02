import { Droplets, Leaf } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export function BrandMark() {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconBadge,
          {
            backgroundColor: colors.primarySubtle,
            borderColor: colors.primaryBorder,
          },
        ]}>
        <Leaf size={26} color={colors.primary} strokeWidth={2.1} />
        <View
          style={[
            styles.dropletCorner,
            {
              backgroundColor: colors.surface,
              borderColor: colors.primaryBorder,
            },
          ]}>
          <Droplets size={13} color={colors.primaryActive} strokeWidth={2.2} />
        </View>
      </View>

      <Text style={[styles.title, { color: colors.textPrimary }]}>Smart Irrigation</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Capstone T02 • Automated Farm Management
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 6,
  },
  iconBadge: {
    width: 60,
    height: 60,
    borderRadius: Radii.xl,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    position: 'relative',
  },
  dropletCorner: {
    position: 'absolute',
    right: -5,
    bottom: -5,
    width: 24,
    height: 24,
    borderRadius: Radii.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
});
