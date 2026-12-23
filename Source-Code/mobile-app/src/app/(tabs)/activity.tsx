import { CloudRain, Droplets, Leaf, Power, Thermometer, Wifi } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useFarm } from '@/context/FarmContext';
import { useTheme } from '@/context/ThemeContext';

export default function ActivityScreen() {
  const { colors } = useTheme();
  const {
    sections,
    events,
    motorActive,
    motorSince,
    toggleMotor,
    toggleSectionIrrigation,
  } = useFarm();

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
                ESP32 + FIREBASE REALTIME DB
              </Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                Farm Activity &amp; Zones
              </Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                4-channel relay controls and sensor telemetry
              </Text>
            </View>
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
                  Main Pumpset: {motorActive ? 'Active' : 'Standby'}
                </Text>
                <Text style={[styles.syncSubtitle, { color: colors.textSecondary }]}>
                  Updated at {motorSince} • Mock RTDB sync
                </Text>
              </View>
            </View>
            <Pressable
              onPress={toggleMotor}
              style={[
                styles.motorChip,
                {
                  backgroundColor: motorActive ? colors.primary : colors.surface,
                  borderColor: motorActive ? colors.primary : colors.border,
                },
              ]}>
              <Text
                style={[
                  styles.motorChipText,
                  { color: motorActive ? colors.onPrimary : colors.textPrimary },
                ]}>
                {motorActive ? 'ON' : 'OFF'}
              </Text>
            </Pressable>
          </View>

          {/* Environment Sensors (DHT11 + FC-37) */}
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Field Environment Sensors
          </Text>
          <View style={styles.metricsGrid}>
            <View
              style={[
                styles.metricCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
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
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}>
              <View style={styles.metricHeader}>
                <CloudRain size={18} color={colors.primary} strokeWidth={2} />
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>
                  FC-37 Rain Sensor
                </Text>
              </View>
              <Text style={[styles.metricValue, { color: colors.textPrimary }]}>Dry</Text>
              <Text style={[styles.metricHint, { color: colors.textSecondary }]}>
                No rainfall detected
              </Text>
            </View>
          </View>

          {/* Zone Relay Controls */}
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              Irrigation Channels &amp; Soil Probes
            </Text>
            <View style={styles.sensorLegend}>
              <Leaf size={14} color={colors.primary} strokeWidth={2.2} />
              <Text style={[styles.legendText, { color: colors.textSecondary }]}>
                {sections.length} Zones
              </Text>
            </View>
          </View>

          <View style={styles.channelList}>
            {sections.map((section) => (
              <View
                key={section.id}
                style={[
                  styles.channelCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: section.irrigationActive
                      ? colors.primaryBorder
                      : colors.border,
                  },
                ]}>
                <View style={styles.channelInfo}>
                  <View style={styles.channelTitleRow}>
                    <Droplets
                      size={18}
                      color={section.irrigationActive ? colors.primary : colors.textSecondary}
                      strokeWidth={2}
                    />
                    <Text style={[styles.channelName, { color: colors.textPrimary }]}>
                      {section.name} • {section.channelName}
                    </Text>
                  </View>
                  <Text style={[styles.channelMeta, { color: colors.textSecondary }]}>
                    {section.sectionCode} • Moisture {section.moisturePercent}%
                  </Text>
                </View>

                <Pressable
                  onPress={() => toggleSectionIrrigation(section.id)}
                  accessibilityRole="switch"
                  accessibilityState={{ checked: section.irrigationActive }}
                  accessibilityLabel={`Toggle ${section.name}`}
                  style={({ pressed }) => [
                    styles.channelButton,
                    {
                      backgroundColor: section.irrigationActive
                        ? pressed
                          ? colors.primaryActive
                          : colors.primary
                        : colors.elevatedSurface,
                      borderColor: section.irrigationActive ? colors.primary : colors.border,
                    },
                  ]}>
                  <Power
                    size={15}
                    color={section.irrigationActive ? colors.onPrimary : colors.textSecondary}
                    strokeWidth={2.3}
                  />
                  <Text
                    style={[
                      styles.channelButtonText,
                      {
                        color: section.irrigationActive
                          ? colors.onPrimary
                          : colors.textSecondary,
                      },
                    ]}>
                    {section.irrigationActive ? 'ON' : 'OFF'}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>

          {/* Activity Log */}
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Recent Activity Log
          </Text>
          <View style={styles.logList}>
            {events.slice(0, 6).map((evt) => (
              <View
                key={evt.id}
                style={[
                  styles.logCard,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <View style={styles.logHeader}>
                  <Text style={[styles.logTitle, { color: colors.textPrimary }]}>
                    {evt.title}
                  </Text>
                  <Text style={[styles.logTime, { color: colors.textSecondary }]}>
                    {evt.time}
                  </Text>
                </View>
                <Text style={[styles.logDetail, { color: colors.textSecondary }]}>
                  {evt.detail}
                </Text>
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
  motorChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  motorChipText: {
    fontSize: 12,
    fontWeight: '700',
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
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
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
  logList: {
    gap: Spacing.sm,
  },
  logCard: {
    borderRadius: Radii.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: 4,
  },
  logHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  logTitle: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  logTime: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  logDetail: {
    fontSize: 12.5,
    lineHeight: 18,
  },
});
