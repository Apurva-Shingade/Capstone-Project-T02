import {
  ChevronRight,
  CloudRain,
  Droplets,
  Leaf,
  Power,
  ScanSearch,
  Thermometer,
  Wifi,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemeToggleButton } from '@/components/ThemeToggleButton';
import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

interface IrrigationChannel {
  id: string;
  name: string;
  sensorLabel: string;
  moisturePercent: number;
  active: boolean;
}

const INITIAL_CHANNELS: IrrigationChannel[] = [
  { id: 'pumpset', name: 'Pumpset', sensorLabel: 'Soil Sensor 1', moisturePercent: 42, active: true },
  { id: 'drip', name: 'Drip Line', sensorLabel: 'Soil Sensor 2', moisturePercent: 58, active: true },
  { id: 'sprinkler', name: 'Sprinkler', sensorLabel: 'Soil Sensor 3', moisturePercent: 34, active: false },
  { id: 'direct', name: 'Direct Pipe', sensorLabel: 'Soil Sensor 4', moisturePercent: 71, active: false },
];

export default function DashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user } = useAuth();
  const [channels, setChannels] = useState<IrrigationChannel[]>(INITIAL_CHANNELS);

  const toggleChannel = (id: string) => {
    setChannels((prev) =>
      prev.map((channel) =>
        channel.id === id ? { ...channel, active: !channel.active } : channel
      )
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.innerContainer}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <Text style={[styles.caption, { color: colors.primary }]}>
                CAPSTONE T02 • ESP32 CONTROLLER
              </Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                {user?.fullName ? `Hi, ${user.fullName}` : 'Smart Farm Dashboard'}
              </Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                {user?.farmLocation ?? 'Khamgaon, Maharashtra'}
              </Text>
            </View>
            <ThemeToggleButton />
          </View>

          {/* Firebase Sync Banner */}
          <View
            style={[
              styles.syncCard,
              {
                backgroundColor: colors.primarySubtle,
                borderColor: colors.primaryBorder,
              },
            ]}>
            <View style={styles.syncLeft}>
              <Wifi size={18} color={colors.primary} strokeWidth={2.2} />
              <View style={styles.syncTextGroup}>
                <Text style={[styles.syncTitle, { color: colors.textPrimary }]}>
                  Firebase Realtime Database Synced
                </Text>
                <Text style={[styles.syncSubtitle, { color: colors.textSecondary }]}>
                  Placeholder UI • Mock telemetry active
                </Text>
              </View>
            </View>
            <View style={[styles.livePill, { backgroundColor: colors.primary }]}>
              <Text style={[styles.livePillText, { color: colors.onPrimary }]}>MOCK</Text>
            </View>
          </View>

          {/* Environment Telemetry (DHT11 + FC-37) */}
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Field Environment
          </Text>
          <View style={styles.metricsGrid}>
            <View
              style={[
                styles.metricCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <View style={styles.metricHeader}>
                <Thermometer size={18} color={colors.primary} strokeWidth={2} />
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  DHT11 Climate
                </Text>
              </View>
              <Text style={[styles.metricValue, { color: colors.textPrimary }]}>29.4°C</Text>
              <Text style={[styles.metricHint, { color: colors.textSecondary }]}>
                64% Relative Humidity
              </Text>
            </View>

            <View
              style={[
                styles.metricCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <View style={styles.metricHeader}>
                <CloudRain size={18} color={colors.primary} strokeWidth={2} />
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  FC-37 Rain
                </Text>
              </View>
              <Text style={[styles.metricValue, { color: colors.textPrimary }]}>Dry</Text>
              <Text style={[styles.metricHint, { color: colors.textSecondary }]}>
                No rainfall detected
              </Text>
            </View>
          </View>

          {/* AI Crop Disease Detector Entry Card */}
          <Pressable
            onPress={() => router.push('/(tabs)/disease-detector')}
            accessibilityRole="button"
            accessibilityLabel="Open AI Crop Disease Detector"
            style={({ pressed }) => [
              styles.toolCard,
              {
                backgroundColor: pressed ? colors.primarySubtle : colors.surface,
                borderColor: colors.primaryBorder,
              },
            ]}>
            <View style={styles.toolLeft}>
              <View
                style={[
                  styles.toolIconBox,
                  { backgroundColor: colors.primarySubtle, borderColor: colors.primaryBorder },
                ]}>
                <ScanSearch size={20} color={colors.primary} strokeWidth={2.2} />
              </View>
              <View style={styles.toolTextGroup}>
                <Text style={[styles.toolTitle, { color: colors.textPrimary }]}>
                  AI Crop Disease Detector
                </Text>
                <Text style={[styles.toolSubtitle, { color: colors.textSecondary }]}>
                  Identify crop diseases with the help of Artificial Intelligence.
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.primary} strokeWidth={2.2} />
          </Pressable>

          {/* 4-Channel Control & Capacitive Soil Sensors */}
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              4-Channel Irrigation Zones
            </Text>
            <View style={styles.sensorLegend}>
              <Leaf size={14} color={colors.primary} strokeWidth={2.2} />
              <Text style={[styles.legendText, { color: colors.textSecondary }]}>
                4× Soil Probes
              </Text>
            </View>
          </View>

          <View style={styles.channelList}>
            {channels.map((channel) => (
              <View
                key={channel.id}
                style={[
                  styles.channelCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: channel.active ? colors.primaryBorder : colors.border,
                  },
                ]}>
                <View style={styles.channelInfo}>
                  <View style={styles.channelTitleRow}>
                    <Droplets
                      size={18}
                      color={channel.active ? colors.primary : colors.textSecondary}
                      strokeWidth={2}
                    />
                    <Text style={[styles.channelName, { color: colors.textPrimary }]}>
                      {channel.name}
                    </Text>
                  </View>
                  <Text style={[styles.channelMeta, { color: colors.textSecondary }]}>
                    {channel.sensorLabel} • Moisture {channel.moisturePercent}%
                  </Text>
                </View>

                <Pressable
                  onPress={() => toggleChannel(channel.id)}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: channel.active }}
                  accessibilityLabel={`Toggle ${channel.name}`}
                  style={({ pressed }) => [
                    styles.channelButton,
                    {
                      backgroundColor: channel.active
                        ? pressed
                          ? colors.primaryActive
                          : colors.primary
                        : colors.elevatedSurface,
                      borderColor: channel.active ? colors.primary : colors.border,
                    },
                  ]}>
                  <Power
                    size={15}
                    color={channel.active ? colors.onPrimary : colors.textSecondary}
                    strokeWidth={2.3}
                  />
                  <Text
                    style={[
                      styles.channelButtonText,
                      {
                        color: channel.active ? colors.onPrimary : colors.textSecondary,
                      },
                    ]}>
                    {channel.active ? 'ON' : 'OFF'}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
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
    gap: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  headerLeft: {
    flex: 1,
    gap: 2,
  },
  caption: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
  },
  syncCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  syncTextGroup: {
    flex: 1,
    gap: 2,
  },
  syncTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  syncSubtitle: {
    fontSize: 12,
    fontWeight: '400',
  },
  livePill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  livePillText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  sensorLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendText: {
    fontSize: 12,
    fontWeight: '500',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  metricCard: {
    flex: 1,
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: 6,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  metricHint: {
    fontSize: 12,
    fontWeight: '400',
  },
  toolCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  toolLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  toolIconBox: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolTextGroup: {
    flex: 1,
    gap: 2,
  },
  toolTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  toolSubtitle: {
    fontSize: 12,
    lineHeight: 17,
  },
  channelList: {
    gap: Spacing.md,
  },
  channelCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  channelInfo: {
    flex: 1,
    gap: 4,
  },
  channelTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  channelName: {
    fontSize: 16,
    fontWeight: '600',
  },
  channelMeta: {
    fontSize: 13,
    fontWeight: '400',
  },
  channelButton: {
    minWidth: 74,
    height: 38,
    paddingHorizontal: Spacing.md,
    borderRadius: Radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  channelButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
});