import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  ChartColumn,
  Check,
  ChevronRight,
  CircleCheck,
  CircleExclamationPoint,
  Droplet,
  EllipsisVertical,
  Hand,
  Info,
  Layers,
  Leaf,
  Power,
  Scan,
  Sprout,
  Wifi,
} from 'lucide-react-native';
import React, { type ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AiChipGlyph,
  DirectPipeGlyph,
  SprinklerGlyph,
} from '@/components/FarmWorkspaceIcons';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ThemedDialogModal } from '@/components/ThemedDialogModal';
import { WaterPumpIllustration } from '@/components/WaterPumpIllustration';
import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import {
  CROP_THUMBNAILS,
  type WateringMethod,
  useFarm,
} from '@/context/FarmContext';
import { useTheme } from '@/context/ThemeContext';

const METHOD_OPTIONS: {
  id: WateringMethod;
  label: string;
}[] = [
  { id: 'drip', label: 'Drip\nIrrigation' },
  { id: 'sprinkler', label: 'Sprinkler' },
  { id: 'direct_pipe', label: 'Direct Pipe' },
  { id: 'manual', label: 'Manual' },
];

const SCHEDULE_PRESETS = [
  'Tomorrow • 6:00 AM',
  'Daily • 6:30 AM',
  'Today • 5:30 PM',
  'Every 2 Days • 7:00 AM',
];

export default function FarmWorkspaceScreen() {
  const router = useRouter();
  const { sectionId } = useLocalSearchParams<{ sectionId?: string }>();
  const { colors, isDark } = useTheme();
  const {
    sections,
    toggleSectionIrrigation,
    toggleWateringMethod,
    updateSectionSchedule,
  } = useFarm();

  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [controlsOffsetY, setControlsOffsetY] = useState(0);
  const [confirmMotorModal, setConfirmMotorModal] = useState(false);
  const [scheduleModalVisible, setScheduleModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);

  const section =
    sections.find((item) => item.id === sectionId) ?? sections[0];

  const isLowMoisture = section.moisturePercent < 40;
  const isHealthy = section.status === 'healthy';
  const deepGreenHeader = isDark ? '#103820' : '#14532D';
  const deepGreenButton = isDark ? '#16A34A' : '#145A2D';

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleReviewOptions = () => {
    scrollViewRef.current?.scrollTo({
      y: Math.max(controlsOffsetY - 12, 0),
      animated: true,
    });
  };

  const handleMotorButtonPress = () => {
    if (section.irrigationActive) {
      toggleSectionIrrigation(section.id);
    } else {
      setConfirmMotorModal(true);
    }
  };

  const handleConfirmStartMotor = () => {
    setConfirmMotorModal(false);
    if (!section.irrigationActive) {
      toggleSectionIrrigation(section.id);
    }
  };

  const renderMethodIcon = (id: WateringMethod, active: boolean) => {
    const iconColor = active ? colors.primary : colors.textSecondary;
    switch (id) {
      case 'drip':
        return <Droplet size={22} color={iconColor} strokeWidth={2.2} />;
      case 'sprinkler':
        return <SprinklerGlyph size={24} color={iconColor} />;
      case 'direct_pipe':
        return <DirectPipeGlyph size={24} color={iconColor} />;
      case 'manual':
        return <Hand size={22} color={iconColor} strokeWidth={2} />;
    }
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: deepGreenHeader }]}>
      {/* Deep Green Top Bar */}
      <View style={[styles.topHeader, { backgroundColor: deepGreenHeader }]}>
        <View style={styles.topHeaderLeft}>
          <Pressable
            onPress={handleBack}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={({ pressed }) => [styles.headerIconBtn, pressed && styles.pressed]}>
            <ArrowLeft size={21} color="#FFFFFF" strokeWidth={2.3} />
          </Pressable>
          <Leaf size={21} color="#4ADE80" strokeWidth={2.3} />
          <Text style={styles.topHeaderTitle}>Farm Workspace</Text>
        </View>

        <Pressable
          onPress={() => setMenuModalVisible(true)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Workspace Options"
          style={({ pressed }) => [styles.headerIconBtn, pressed && styles.pressed]}>
          <EllipsisVertical size={20} color="#FFFFFF" strokeWidth={2.2} />
        </Pressable>
      </View>

      {/* Scrollable Body */}
      <ScrollView
        ref={scrollViewRef}
        style={[styles.scrollContainer, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.innerContainer}>
          {/* Hero Section Card */}
          <View
            style={[
              styles.heroCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <Image
              source={CROP_THUMBNAILS[section.cropType]}
              style={styles.heroImage}
              contentFit="cover"
              transition={200}
            />

            <View style={[styles.heroBody, { backgroundColor: colors.surface }]}>
              <View style={styles.heroTopRow}>
                <View style={styles.heroTitleCol}>
                  <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
                    {section.name}
                  </Text>
                  <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                    {section.sectionCode} • {section.areaAcres}{' '}
                    {section.areaAcres === 1 ? 'Acre' : 'Acres'}
                  </Text>
                </View>

                <View
                  style={[
                    styles.healthBadge,
                    {
                      backgroundColor: isHealthy
                        ? isDark
                          ? 'rgba(22, 163, 74, 0.2)'
                          : '#E6F7EC'
                        : isDark
                          ? 'rgba(245, 158, 11, 0.2)'
                          : '#FEF3C7',
                    },
                  ]}>
                  {isHealthy ? (
                    <CircleCheck size={15} color={colors.primary} strokeWidth={2.3} />
                  ) : (
                    <CircleExclamationPoint
                      size={15}
                      color={isDark ? '#FBBF24' : '#D97706'}
                      strokeWidth={2.3}
                    />
                  )}
                  <Text
                    style={[
                      styles.healthBadgeText,
                      {
                        color: isHealthy
                          ? isDark
                            ? '#4ADE80'
                            : '#15803D'
                          : isDark
                            ? '#FBBF24'
                            : '#B45309',
                      },
                    ]}>
                    {isHealthy ? 'Healthy' : 'Needs Check'}
                  </Text>
                </View>
              </View>

              <View style={styles.metaChipsRow}>
                <View
                  style={[
                    styles.metaChip,
                    {
                      backgroundColor: colors.elevatedSurface,
                      borderColor: colors.border,
                    },
                  ]}>
                  <Layers size={13} color="#92400E" strokeWidth={2} />
                  <Text style={[styles.metaChipText, { color: colors.textPrimary }]}>
                    {section.soilType}
                  </Text>
                </View>

                <View
                  style={[
                    styles.metaChip,
                    {
                      backgroundColor: isDark ? 'rgba(22, 163, 74, 0.14)' : '#ECFDF3',
                      borderColor: colors.primaryBorder,
                    },
                  ]}>
                  <Sprout size={13} color={colors.primary} strokeWidth={2.2} />
                  <Text style={[styles.metaChipText, { color: colors.textPrimary }]}>
                    {section.growthStage} Stage
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Soil Moisture Card */}
          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Droplet size={17} color={colors.primary} strokeWidth={2.3} />
                <Text style={[styles.cardHeaderTitle, { color: colors.textPrimary }]}>
                  Soil Moisture
                </Text>
              </View>

              <View
                style={[
                  styles.statusChip,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#E6F7EC',
                  },
                ]}>
                <Wifi size={13} color={colors.primary} strokeWidth={2.2} />
                <Text
                  style={[
                    styles.statusChipText,
                    { color: isDark ? '#4ADE80' : '#15803D' },
                  ]}>
                  Sensor Online
                </Text>
              </View>
            </View>

            <View style={styles.moistureValueRow}>
              <Text
                style={[
                  styles.moisturePercent,
                  { color: isDark ? colors.primaryActive : '#14532D' },
                ]}>
                {section.moisturePercent}%
              </Text>
              <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />
              <View
                style={[
                  styles.moistureBadge,
                  {
                    backgroundColor: isLowMoisture
                      ? isDark
                        ? 'rgba(245, 158, 11, 0.2)'
                        : '#FCEFD6'
                      : isDark
                        ? 'rgba(22, 163, 74, 0.2)'
                        : '#DCFCE7',
                  },
                ]}>
                {isLowMoisture ? (
                  <CircleExclamationPoint
                    size={15}
                    color={isDark ? '#FBBF24' : '#B45309'}
                    strokeWidth={2.4}
                  />
                ) : (
                  <CircleCheck size={15} color={colors.primary} strokeWidth={2.4} />
                )}
                <Text
                  style={[
                    styles.moistureBadgeText,
                    {
                      color: isLowMoisture
                        ? isDark
                          ? '#FBBF24'
                          : '#92400E'
                        : isDark
                          ? '#4ADE80'
                          : '#15803D',
                    },
                  ]}>
                  {isLowMoisture ? 'Low' : 'Optimal'}
                </Text>
              </View>
            </View>
          </View>

          {/* Smart Watering Recommendation Card */}
          <View
            style={[
              styles.recommendationCard,
              {
                backgroundColor: isLowMoisture
                  ? isDark
                    ? 'rgba(217, 119, 6, 0.14)'
                    : '#FDF3DF'
                  : isDark
                    ? 'rgba(22, 163, 74, 0.14)'
                    : '#EAF8EE',
                borderColor: isLowMoisture
                  ? isDark
                    ? 'rgba(251, 191, 36, 0.35)'
                    : '#F3D49D'
                  : colors.primaryBorder,
              },
            ]}>
            <View style={styles.recTopRow}>
              <AiChipGlyph color={colors.primary} size={46} />
              <View
                style={[
                  styles.recDivider,
                  {
                    backgroundColor: isLowMoisture
                      ? isDark
                        ? 'rgba(251, 191, 36, 0.3)'
                        : '#E7C88B'
                      : colors.primaryBorder,
                  },
                ]}
              />
              <View style={styles.recTextCol}>
                <View style={styles.recHeaderLine}>
                  <Text style={[styles.recKicker, { color: colors.textPrimary }]}>
                    Smart Watering Recommendation
                  </Text>
                  <Droplet
                    size={15}
                    color={
                      isLowMoisture
                        ? isDark
                          ? '#FBBF24'
                          : '#B45309'
                        : colors.primary
                    }
                    strokeWidth={2.3}
                  />
                </View>
                <Text
                  style={[
                    styles.recHeadline,
                    {
                      color: isLowMoisture
                        ? isDark
                          ? '#FBBF24'
                          : '#B45309'
                        : colors.primary,
                    },
                  ]}>
                  {isLowMoisture ? 'Watering Recommended' : 'Moisture Optimal'}
                </Text>
                <Text style={[styles.recBody, { color: colors.textSecondary }]}>
                  {isLowMoisture
                    ? 'Soil moisture is below the configured target range.'
                    : 'Soil moisture is within your configured target range.'}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={handleReviewOptions}
              accessibilityRole="button"
              accessibilityLabel="Review Watering Options"
              style={({ pressed }) => [
                styles.recActionButton,
                {
                  backgroundColor: pressed ? colors.primaryActive : deepGreenButton,
                },
              ]}>
              <Droplet size={16} color="#FFFFFF" strokeWidth={2.3} />
              <Text style={styles.recActionText}>Review Watering Options</Text>
            </Pressable>
          </View>

          {/* Watering Methods Card */}
          <View
            onLayout={(e) => setControlsOffsetY(e.nativeEvent.layout.y)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <View style={styles.methodsHeader}>
              <View style={styles.cardHeaderLeft}>
                <Leaf size={17} color={colors.primary} strokeWidth={2.3} />
                <Text style={[styles.cardHeaderTitle, { color: colors.textPrimary }]}>
                  Watering Methods
                </Text>
              </View>
              <Text style={[styles.methodsSubtitle, { color: colors.textSecondary }]}>
                Multiple methods are configured for this section
              </Text>
            </View>

            <View style={styles.methodsRow}>
              {METHOD_OPTIONS.map((opt) => {
                const selected = section.wateringMethods.includes(opt.id);
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => toggleWateringMethod(section.id, opt.id)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    accessibilityLabel={opt.label.replace('\n', ' ')}
                    style={({ pressed }) => [
                      styles.methodTile,
                      {
                        backgroundColor: selected
                          ? isDark
                            ? 'rgba(22, 163, 74, 0.16)'
                            : '#E8F8EE'
                          : colors.elevatedSurface,
                        borderColor: selected ? colors.primary : colors.border,
                        borderWidth: selected ? 1.5 : 1,
                        opacity: pressed ? 0.85 : 1,
                      },
                    ]}>
                    {selected ? (
                      <View
                        style={[
                          styles.methodCheckBadge,
                          { backgroundColor: colors.primary },
                        ]}>
                        <Check size={10} color="#FFFFFF" strokeWidth={3} />
                      </View>
                    ) : null}

                    {renderMethodIcon(opt.id, selected)}

                    <Text
                      style={[
                        styles.methodLabel,
                        {
                          color: selected
                            ? isDark
                              ? '#4ADE80'
                              : '#14532D'
                            : colors.textSecondary,
                          fontWeight: selected ? '700' : '600',
                        },
                      ]}>
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Motor Control Card */}
          <View
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Droplet size={17} color={colors.primary} strokeWidth={2.3} />
                <Text style={[styles.cardHeaderTitle, { color: colors.textPrimary }]}>
                  Motor Control
                </Text>
              </View>

              <View
                style={[
                  styles.statusChip,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#E6F7EC',
                  },
                ]}>
                <Wifi size={13} color={colors.primary} strokeWidth={2.2} />
                <Text
                  style={[
                    styles.statusChipText,
                    { color: isDark ? '#4ADE80' : '#15803D' },
                  ]}>
                  Connected
                </Text>
              </View>
            </View>

            <View style={styles.motorControlRow}>
              <View
                style={[
                  styles.motorPreviewBox,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.14)' : '#EAF8EE',
                    borderColor: colors.primaryBorder,
                  },
                ]}>
                <WaterPumpIllustration active={section.irrigationActive} isDark={isDark} />
              </View>

              <View style={styles.motorControlRight}>
                <View
                  style={[
                    styles.motorStatePill,
                    {
                      backgroundColor: section.irrigationActive
                        ? isDark
                          ? 'rgba(22, 163, 74, 0.22)'
                          : '#DCFCE7'
                        : colors.elevatedSurface,
                      borderColor: section.irrigationActive
                        ? colors.primaryBorder
                        : colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.motorStateText,
                      {
                        color: section.irrigationActive
                          ? colors.primary
                          : colors.textPrimary,
                      },
                    ]}>
                    {section.irrigationActive ? 'Motor ON' : 'Motor OFF'}
                  </Text>
                </View>

                <Text style={[styles.motorBreadcrumb, { color: colors.textSecondary }]}>
                  {section.name} / {section.sectionCode}
                </Text>

                <Pressable
                  onPress={handleMotorButtonPress}
                  accessibilityRole="button"
                  accessibilityLabel={
                    section.irrigationActive ? 'Turn Motor OFF' : 'Turn Motor ON'
                  }
                  style={({ pressed }) => [
                    styles.motorActionButton,
                    {
                      backgroundColor: section.irrigationActive
                        ? colors.error
                        : pressed
                          ? colors.primaryActive
                          : deepGreenButton,
                    },
                  ]}>
                  <Power size={16} color="#FFFFFF" strokeWidth={2.3} />
                  <Text style={styles.motorActionText}>
                    {section.irrigationActive ? 'Turn Motor OFF' : 'Turn Motor ON'}
                  </Text>
                </Pressable>

                <View style={styles.motorHintRow}>
                  <Info size={12} color={colors.textSecondary} strokeWidth={2} />
                  <Text style={[styles.motorHintText, { color: colors.textSecondary }]}>
                    Motor starts only after your confirmation.
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Scheduled Irrigation Card */}
          <View
            style={[
              styles.scheduleCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <View style={styles.scheduleLeft}>
              <View
                style={[
                  styles.scheduleIconBox,
                  { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#EAF8EE' },
                ]}>
                <Calendar size={19} color={colors.primary} strokeWidth={2.2} />
              </View>
              <View style={styles.scheduleTextCol}>
                <Text style={[styles.scheduleTitle, { color: colors.textPrimary }]}>
                  Scheduled Irrigation
                </Text>
                <Text style={[styles.scheduleSubtext, { color: colors.textSecondary }]}>
                  {section.scheduleLabel}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => setScheduleModalVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Manage Schedule"
              style={({ pressed }) => [
                styles.manageScheduleBtn,
                {
                  backgroundColor: isDark ? 'rgba(22, 163, 74, 0.2)' : '#DCFCE7',
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <Text
                style={[
                  styles.manageScheduleText,
                  { color: isDark ? '#4ADE80' : '#14532D' },
                ]}>
                Manage Schedule
              </Text>
              <ChevronRight
                size={14}
                color={isDark ? '#4ADE80' : '#14532D'}
                strokeWidth={2.5}
              />
            </Pressable>
          </View>

          {/* Bottom Split Summary: Crop Health | Recent Activity */}
          <View
            style={[
              styles.splitCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <Pressable
              onPress={() => router.push('/(tabs)/disease-detector')}
              accessibilityRole="button"
              accessibilityLabel="Crop Health Status"
              style={({ pressed }) => [styles.splitHalf, pressed && styles.pressed]}>
              <View style={styles.splitTopRow}>
                <Sprout size={17} color={colors.primary} strokeWidth={2.2} />
                <Text style={[styles.splitLabel, { color: colors.textSecondary }]}>
                  Crop Health
                </Text>
              </View>
              <View style={styles.splitStatusRow}>
                <Text
                  style={[
                    styles.splitStatusValue,
                    {
                      color: isHealthy
                        ? colors.primary
                        : isDark
                          ? '#FBBF24'
                          : '#B45309',
                    },
                  ]}>
                  {isHealthy ? 'Healthy' : 'Needs Check'}
                </Text>
                {isHealthy ? (
                  <CircleCheck size={14} color={colors.primary} strokeWidth={2.5} />
                ) : (
                  <CircleExclamationPoint
                    size={14}
                    color={isDark ? '#FBBF24' : '#D97706'}
                    strokeWidth={2.5}
                  />
                )}
              </View>
              <Text style={[styles.splitSubtext, { color: colors.textSecondary }]}>
                Growth Stage: {section.growthStage}
              </Text>
            </Pressable>

            <View style={[styles.splitDivider, { backgroundColor: colors.border }]} />

            <Pressable
              onPress={() => router.push('/(tabs)/activity')}
              accessibilityRole="button"
              accessibilityLabel="Recent Activity"
              style={({ pressed }) => [styles.splitHalf, pressed && styles.pressed]}>
              <View style={styles.splitTopRow}>
                <ChartColumn size={16} color={colors.primary} strokeWidth={2.2} />
                <Text style={[styles.splitLabel, { color: colors.textSecondary }]}>
                  Recent Activity
                </Text>
              </View>
              <View style={styles.activityRowsWrap}>
                <View style={styles.activityLines}>
                  <Text
                    style={[styles.activityLine, { color: colors.textPrimary }]}
                    numberOfLines={1}>
                    Motor: {section.irrigationActive ? 'ON' : 'OFF'} • {section.lastMotorAgo}
                  </Text>
                  <Text
                    style={[styles.activityLine, { color: colors.textSecondary }]}
                    numberOfLines={1}>
                    Moisture: {section.moisturePercent}% • {section.lastMoistureAgo}
                  </Text>
                </View>
                <ChevronRight size={16} color={colors.textSecondary} strokeWidth={2.2} />
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Motor Confirmation Modal */}
      <ThemedDialogModal
        visible={confirmMotorModal}
        title="Confirm Motor Start"
        onClose={() => setConfirmMotorModal(false)}>
        <Text style={[styles.modalBodyText, { color: colors.textSecondary }]}>
          Start irrigation motor for {section.name} ({section.sectionCode})? Current soil
          moisture is {section.moisturePercent}%.
        </Text>
        <PrimaryButton title="Confirm & Turn Motor ON" onPress={handleConfirmStartMotor} />
      </ThemedDialogModal>

      {/* Schedule Selector Modal */}
      <ThemedDialogModal
        visible={scheduleModalVisible}
        title="Irrigation Schedule"
        onClose={() => setScheduleModalVisible(false)}>
        <Text style={[styles.modalBodyText, { color: colors.textSecondary }]}>
          Choose an automated irrigation schedule for {section.name}:
        </Text>
        <View style={styles.scheduleOptionsList}>
          {SCHEDULE_PRESETS.map((preset) => {
            const active = section.scheduleLabel === preset;
            return (
              <Pressable
                key={preset}
                onPress={() => {
                  updateSectionSchedule(section.id, preset);
                  setScheduleModalVisible(false);
                }}
                style={[
                  styles.scheduleOptionBtn,
                  {
                    backgroundColor: active ? colors.primarySubtle : colors.elevatedSurface,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.scheduleOptionText,
                    { color: active ? colors.primary : colors.textPrimary },
                  ]}>
                  {preset}
                </Text>
                {active ? (
                  <CircleCheck size={16} color={colors.primary} strokeWidth={2.4} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </ThemedDialogModal>

      {/* Workspace Quick Actions Modal */}
      <ThemedDialogModal
        visible={menuModalVisible}
        title={`${section.name} Actions`}
        onClose={() => setMenuModalVisible(false)}>
        <Pressable
          onPress={() => {
            setMenuModalVisible(false);
            router.push('/(tabs)/disease-detector');
          }}
          style={[
            styles.menuActionBtn,
            { backgroundColor: colors.elevatedSurface, borderColor: colors.border },
          ]}>
          <Scan size={18} color={colors.primary} strokeWidth={2.2} />
          <Text style={[styles.menuActionText, { color: colors.textPrimary }]}>
            Scan Crop Leaf (AI Detector)
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setMenuModalVisible(false);
            router.push('/(tabs)/activity');
          }}
          style={[
            styles.menuActionBtn,
            { backgroundColor: colors.elevatedSurface, borderColor: colors.border },
          ]}>
          <ChartColumn size={18} color={colors.primary} strokeWidth={2.2} />
          <Text style={[styles.menuActionText, { color: colors.textPrimary }]}>
            View ESP32 &amp; RTDB Activity
          </Text>
        </Pressable>
        <PrimaryButton title="Close" onPress={() => setMenuModalVisible(false)} />
      </ThemedDialogModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  topHeader: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIconBtn: {
    padding: 4,
  },
  pressed: {
    opacity: 0.78,
  },
  topHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  heroCard: {
    borderRadius: Radii.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 118,
  },
  heroBody: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -18,
    gap: Spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  heroTitleCol: {
    flex: 1,
    gap: 2,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 13,
    fontWeight: '500',
  },
  healthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
  },
  healthBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  metaChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  metaChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  cardHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
  },
  statusChipText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  moistureValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  moisturePercent: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  verticalDivider: {
    width: 1,
    height: 30,
  },
  moistureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.full,
  },
  moistureBadgeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  recommendationCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  recTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  recDivider: {
    width: 1.5,
    height: 52,
  },
  recTextCol: {
    flex: 1,
    gap: 2,
  },
  recHeaderLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  recKicker: {
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
  recHeadline: {
    fontSize: 16.5,
    fontWeight: '800',
  },
  recBody: {
    fontSize: 12,
    lineHeight: 17,
  },
  recActionButton: {
    height: 44,
    borderRadius: Radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  recActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  methodsHeader: {
    gap: 3,
  },
  methodsSubtitle: {
    fontSize: 12,
    fontWeight: '400',
  },
  methodsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  methodTile: {
    flex: 1,
    minHeight: 82,
    borderRadius: Radii.md,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    position: 'relative',
  },
  methodCheckBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodLabel: {
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
  },
  motorControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  motorPreviewBox: {
    width: 96,
    height: 92,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  motorControlRight: {
    flex: 1,
    gap: 6,
  },
  motorStatePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  motorStateText: {
    fontSize: 12,
    fontWeight: '700',
  },
  motorBreadcrumb: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  motorActionButton: {
    height: 42,
    borderRadius: Radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  motorActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  motorHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  motorHintText: {
    fontSize: 10.5,
    flex: 1,
  },
  scheduleCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  scheduleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  scheduleIconBox: {
    width: 38,
    height: 38,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleTextCol: {
    flex: 1,
    gap: 2,
  },
  scheduleTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  scheduleSubtext: {
    fontSize: 12,
    fontWeight: '500',
  },
  manageScheduleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: Radii.full,
  },
  manageScheduleText: {
    fontSize: 12,
    fontWeight: '700',
  },
  splitCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.md,
  },
  splitHalf: {
    flex: 1,
    gap: 4,
  },
  splitDivider: {
    width: 1,
  },
  splitTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  splitLabel: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  splitStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  splitStatusValue: {
    fontSize: 15,
    fontWeight: '800',
  },
  splitSubtext: {
    fontSize: 11,
    fontWeight: '500',
  },
  activityRowsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
    marginTop: 2,
  },
  activityLines: {
    flex: 1,
    gap: 2,
  },
  activityLine: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  modalBodyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  scheduleOptionsList: {
    gap: Spacing.sm,
  },
  scheduleOptionBtn: {
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scheduleOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  menuActionBtn: {
    borderRadius: Radii.md,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuActionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
