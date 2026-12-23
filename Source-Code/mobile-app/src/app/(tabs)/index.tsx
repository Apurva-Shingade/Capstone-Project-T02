import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  ArrowRight,
  Bell,
  ChartColumn,
  ChevronRight,
  CircleCheck,
  CircleExclamationPoint,
  Clock,
  Droplet,
  LandPlot,
  Layers,
  Leaf,
  Plus,
  Ruler,
  Sprout,
  User,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FarmHeroIllustration } from '@/components/FarmHeroIllustration';
import { FormInput } from '@/components/FormInput';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ThemedDialogModal } from '@/components/ThemedDialogModal';
import { WaterPumpIllustration } from '@/components/WaterPumpIllustration';
import { MaxContentWidth, Radii, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import {
  CROP_THUMBNAILS,
  type CropType,
  useFarm,
} from '@/context/FarmContext';
import { useTheme } from '@/context/ThemeContext';

const CROP_OPTIONS: { label: string; value: CropType }[] = [
  { label: 'Cotton', value: 'cotton' },
  { label: 'Soybean', value: 'soybean' },
  { label: 'Tomato', value: 'tomato' },
  { label: 'Chilli', value: 'chilli' },
];

function resolveGreetingName(fullName?: string): string {
  if (!fullName) return 'Farmer';
  const trimmed = fullName.trim();
  if (!trimmed || trimmed === 'Capstone Farm Admin' || trimmed === 'Farm Operator') {
    return 'Farmer';
  }
  const firstWord = trimmed.split(/\s+/)[0];
  return firstWord || 'Farmer';
}

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const {
    sections,
    events,
    motorActive,
    motorSince,
    unreadAlerts,
    totalAreaAcres,
    totalCrops,
    totalSections,
    activeIrrigationZones,
    toggleMotor,
    addFarmSection,
    markAlertsRead,
  } = useFarm();

  const [alertsModalVisible, setAlertsModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newSectionName, setNewSectionName] = useState('');
  const [newSectionAcres, setNewSectionAcres] = useState('1.0');
  const [newCropType, setNewCropType] = useState<CropType>('cotton');
  const [formError, setFormError] = useState<string | undefined>(undefined);

  const greetingName = resolveGreetingName(user?.fullName);

  const handleOpenAlerts = () => {
    markAlertsRead();
    setAlertsModalVisible(true);
  };

  const handleCreateSection = () => {
    const parsedAcres = Number.parseFloat(newSectionAcres);
    if (!newSectionName.trim()) {
      setFormError('Enter a name for this farm section');
      return;
    }
    if (!Number.isFinite(parsedAcres) || parsedAcres <= 0) {
      setFormError('Enter a valid area in acres (e.g. 1.5)');
      return;
    }
    addFarmSection({
      name: newSectionName.trim(),
      areaAcres: Math.round(parsedAcres * 10) / 10,
      cropType: newCropType,
    });
    setNewSectionName('');
    setNewSectionAcres('1.0');
    setNewCropType('cotton');
    setFormError(undefined);
    setAddModalVisible(false);
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.innerContainer}>
          {/* Hero Wrapper (Top Bar + Welcome Greeting + Scenic Farm Background) */}
          <View style={styles.heroContainer}>
            {/* Top Bar */}
            <View style={styles.topBar}>
              <View style={styles.brandRow}>
                <View
                  style={[
                    styles.brandIconBox,
                    {
                      backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#E2F6E8',
                      borderColor: colors.primaryBorder,
                    },
                  ]}>
                  <Leaf size={20} color={colors.primary} strokeWidth={2.2} />
                </View>
                <View style={styles.brandTextCol}>
                  <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
                    Smart Irrigation
                  </Text>
                  <Text style={[styles.brandSubtitle, { color: colors.textSecondary }]}>
                    Capstone T02 • Automated Farm Management
                  </Text>
                </View>
              </View>

              <View style={styles.topActions}>
                <Pressable
                  onPress={handleOpenAlerts}
                  accessibilityRole="button"
                  accessibilityLabel="Farm Notifications"
                  style={({ pressed }) => [
                    styles.iconCircle,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}>
                  <Bell size={18} color={colors.textPrimary} strokeWidth={2} />
                  {unreadAlerts > 0 ? <View style={styles.notificationDot} /> : null}
                </Pressable>

                <Pressable
                  onPress={() => router.push('/(tabs)/settings')}
                  accessibilityRole="button"
                  accessibilityLabel="Open Profile"
                  style={({ pressed }) => [
                    styles.iconCircle,
                    {
                      backgroundColor: isDark ? 'rgba(22, 163, 74, 0.22)' : '#DCFCE7',
                      borderColor: colors.primaryBorder,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}>
                  <User size={18} color={colors.primary} strokeWidth={2.2} />
                </Pressable>
              </View>
            </View>

            {/* Welcome Greeting + Farm Illustration */}
            <View style={styles.welcomeBanner}>
              <View style={styles.heroIllustrationLayer} pointerEvents="none">
                <FarmHeroIllustration isDark={isDark} />
              </View>

              <View style={styles.welcomeTextBlock}>
                <Text style={[styles.welcomeHeading, { color: colors.textPrimary }]}>
                  Welcome Back,{'\n'}
                  {greetingName}! 👋
                </Text>
                <Text style={[styles.welcomeSubtext, { color: colors.textSecondary }]}>
                  Let&apos;s take care of your farm today.
                </Text>
              </View>
            </View>
          </View>

          {/* Main Dashboard Content */}
          <View style={styles.contentBody}>
            {/* Farm Overview Header */}
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionTitleGroup}>
                <ChartColumn size={18} color={colors.primary} strokeWidth={2.3} />
                <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>
                  Farm Overview
                </Text>
              </View>
              <Pressable
                onPress={() => router.push('/(tabs)/activity')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="View Farm Overview Details"
                style={styles.sectionLinkRow}>
                <Text style={[styles.sectionLinkText, { color: colors.primary }]}>
                  View Details
                </Text>
                <ArrowRight size={15} color={colors.primary} strokeWidth={2.3} />
              </Pressable>
            </View>

            {/* 2x2 KPI Cards */}
            <View style={styles.kpiGrid}>
              <View
                style={[
                  styles.kpiCard,
                  styles.cardElevation,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <View
                  style={[
                    styles.kpiIconBox,
                    { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#EAF8EE' },
                  ]}>
                  <LandPlot size={22} color={colors.primary} strokeWidth={2} />
                </View>
                <View style={styles.kpiTextCol}>
                  <Text style={[styles.kpiValue, { color: colors.textPrimary }]}>
                    {totalAreaAcres.toFixed(1)}
                  </Text>
                  <Text style={[styles.kpiLabel, { color: colors.textSecondary }]}>
                    Total Area{'\n'}(Acres)
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.kpiCard,
                  styles.cardElevation,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <View
                  style={[
                    styles.kpiIconBox,
                    { backgroundColor: isDark ? 'rgba(14, 165, 233, 0.16)' : '#EAF4FE' },
                  ]}>
                  <Sprout size={22} color={colors.primary} strokeWidth={2} />
                </View>
                <View style={styles.kpiTextCol}>
                  <Text style={[styles.kpiValue, { color: colors.textPrimary }]}>
                    {totalCrops}
                  </Text>
                  <Text style={[styles.kpiLabel, { color: colors.textSecondary }]}>
                    Total Crops
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.kpiCard,
                  styles.cardElevation,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <View
                  style={[
                    styles.kpiIconBox,
                    { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : '#FEF5E6' },
                  ]}>
                  <Layers size={22} color="#D97706" strokeWidth={2} />
                </View>
                <View style={styles.kpiTextCol}>
                  <Text style={[styles.kpiValue, { color: colors.textPrimary }]}>
                    {totalSections}
                  </Text>
                  <Text style={[styles.kpiLabel, { color: colors.textSecondary }]}>
                    Farm Sections
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.kpiCard,
                  styles.cardElevation,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}>
                <View
                  style={[
                    styles.kpiIconBox,
                    { backgroundColor: isDark ? 'rgba(147, 51, 234, 0.18)' : '#F4EAFF' },
                  ]}>
                  <Droplet size={22} color="#9333EA" strokeWidth={2} />
                </View>
                <View style={styles.kpiTextCol}>
                  <Text style={[styles.kpiValue, { color: colors.textPrimary }]}>
                    {activeIrrigationZones}
                  </Text>
                  <Text style={[styles.kpiLabel, { color: colors.textSecondary }]}>
                    Irrigation Zones
                  </Text>
                </View>
              </View>
            </View>

            {/* Motor Status Card */}
            <Pressable
              onPress={toggleMotor}
              accessibilityRole="switch"
              accessibilityState={{ checked: motorActive }}
              accessibilityLabel="Toggle Main Irrigation Motor"
              style={({ pressed }) => [
                styles.motorCard,
                {
                  backgroundColor: isDark ? 'rgba(22, 163, 74, 0.14)' : '#E8F7ED',
                  borderColor: colors.primaryBorder,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}>
              <WaterPumpIllustration active={motorActive} isDark={isDark} />

              <View style={styles.motorTextCol}>
                <Text style={[styles.motorLabel, { color: colors.textPrimary }]}>
                  Motor Status
                </Text>
                <View style={styles.motorStatusRow}>
                  <Text
                    style={[
                      styles.motorStatusText,
                      { color: motorActive ? colors.primary : colors.textSecondary },
                    ]}>
                    {motorActive ? 'Active' : 'Standby'}
                  </Text>
                  <View
                    style={[
                      styles.motorDot,
                      {
                        backgroundColor: motorActive
                          ? colors.primaryActive
                          : colors.textSecondary,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.motorSubtext, { color: colors.textSecondary }]}>
                  {motorActive ? 'Watering in progress...' : 'Tap to start motor'}
                </Text>
              </View>

              <View
                style={[
                  styles.sinceBadge,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.22)' : '#D5F2DF',
                  },
                ]}>
                <Clock
                  size={15}
                  color={isDark ? colors.primaryActive : '#15803D'}
                  strokeWidth={2.2}
                />
                <View>
                  <Text
                    style={[
                      styles.sinceLabel,
                      { color: isDark ? colors.textPrimary : '#14532D' },
                    ]}>
                    Since
                  </Text>
                  <Text
                    style={[
                      styles.sinceTime,
                      { color: isDark ? colors.primaryActive : '#15803D' },
                    ]}>
                    {motorSince}
                  </Text>
                </View>
              </View>
            </Pressable>

            {/* My Farm Sections Header */}
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionTitleGroup}>
                <Leaf size={18} color={colors.primary} strokeWidth={2.2} />
                <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>
                  My Farm Sections
                </Text>
              </View>
              <Pressable
                onPress={() => router.push('/(tabs)/activity')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="View All Farm Sections"
                style={styles.sectionLinkRow}>
                <Text style={[styles.sectionLinkText, { color: colors.primary }]}>
                  View All
                </Text>
                <ArrowRight size={15} color={colors.primary} strokeWidth={2.3} />
              </Pressable>
            </View>

            {/* 2x2 Farm Section Cards */}
            <View style={styles.sectionsGrid}>
              {sections.map((section) => {
                const isHealthy = section.status === 'healthy';
                return (
                  <Pressable
                    key={section.id}
                    onPress={() =>
                      router.push({
                        pathname: '/(tabs)/farm-workspace',
                        params: { sectionId: section.id },
                      })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`${section.sectionCode} ${section.name}`}
                    style={({ pressed }) => [
                      styles.sectionCard,
                      styles.cardElevation,
                      {
                        backgroundColor: colors.surface,
                        borderColor: pressed ? colors.primary : colors.border,
                      },
                    ]}>
                    <Image
                      source={CROP_THUMBNAILS[section.cropType]}
                      style={styles.cropThumbnail}
                      contentFit="cover"
                      transition={200}
                    />

                    <View style={styles.sectionCardBody}>
                      <Text style={[styles.sectionCode, { color: colors.textSecondary }]}>
                        {section.sectionCode}
                      </Text>
                      <Text
                        style={[styles.sectionName, { color: colors.textPrimary }]}
                        numberOfLines={1}>
                        {section.name}
                      </Text>

                      <View style={styles.sectionMetaRow}>
                        <View style={styles.acresRow}>
                          <Ruler size={11} color={colors.textSecondary} strokeWidth={2} />
                          <Text style={[styles.acresText, { color: colors.textSecondary }]}>
                            {section.areaAcres} {section.areaAcres === 1 ? 'Acre' : 'Acres'}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.chevronCircle,
                            { backgroundColor: colors.primarySubtle },
                          ]}>
                          <ChevronRight size={13} color={colors.primary} strokeWidth={2.5} />
                        </View>
                      </View>

                      <View
                        style={[
                          styles.statusPill,
                          {
                            backgroundColor: isHealthy
                              ? isDark
                                ? 'rgba(22, 163, 74, 0.2)'
                                : '#DCFCE7'
                              : isDark
                                ? 'rgba(245, 158, 11, 0.2)'
                                : '#FEF3C7',
                          },
                        ]}>
                        {isHealthy ? (
                          <CircleCheck size={12} color={colors.primary} strokeWidth={2.4} />
                        ) : (
                          <CircleExclamationPoint
                            size={12}
                            color={isDark ? '#FBBF24' : '#D97706'}
                            strokeWidth={2.4}
                          />
                        )}
                        <Text
                          style={[
                            styles.statusPillText,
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
                  </Pressable>
                );
              })}
            </View>

            {/* Add New Farm Section Dashed CTA */}
            <Pressable
              onPress={() => {
                setFormError(undefined);
                setAddModalVisible(true);
              }}
              accessibilityRole="button"
              accessibilityLabel="Add New Farm Section"
              style={({ pressed }) => [
                styles.addSectionCard,
                {
                  borderColor: pressed ? colors.primary : colors.primaryBorder,
                  backgroundColor: isDark
                    ? 'rgba(22, 163, 74, 0.08)'
                    : 'rgba(255, 255, 255, 0.78)',
                },
              ]}>
              <View style={styles.addSectionTitleRow}>
                <View style={[styles.plusCircle, { backgroundColor: colors.primary }]}>
                  <Plus size={15} color={colors.onPrimary} strokeWidth={2.8} />
                </View>
                <Text
                  style={[
                    styles.addSectionTitle,
                    { color: isDark ? colors.primaryActive : '#14532D' },
                  ]}>
                  Add New Farm Section
                </Text>
              </View>
              <Text style={[styles.addSectionSubtext, { color: colors.textSecondary }]}>
                Create and manage your farm sections
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Farm Notifications Modal */}
      <ThemedDialogModal
        visible={alertsModalVisible}
        title="Farm Alerts & Updates"
        onClose={() => setAlertsModalVisible(false)}>
        <View style={styles.modalList}>
          {events.slice(0, 3).map((evt) => (
            <View
              key={evt.id}
              style={[
                styles.alertRow,
                { backgroundColor: colors.elevatedSurface, borderColor: colors.border },
              ]}>
              <Text style={[styles.alertTitle, { color: colors.textPrimary }]}>
                {evt.title}
              </Text>
              <Text style={[styles.alertDetail, { color: colors.textSecondary }]}>
                {evt.detail} • {evt.time}
              </Text>
            </View>
          ))}
        </View>
        <PrimaryButton title="Close" onPress={() => setAlertsModalVisible(false)} />
      </ThemedDialogModal>

      {/* Add New Farm Section Modal */}
      <ThemedDialogModal
        visible={addModalVisible}
        title="Add New Farm Section"
        onClose={() => setAddModalVisible(false)}>
        <FormInput
          label="Section Name"
          icon={Leaf}
          placeholder="e.g. Wheat Farm"
          value={newSectionName}
          onChangeText={(text) => {
            setNewSectionName(text);
            setFormError(undefined);
          }}
        />
        <FormInput
          label="Area (Acres)"
          icon={Ruler}
          placeholder="e.g. 1.5"
          value={newSectionAcres}
          onChangeText={(text) => {
            setNewSectionAcres(text);
            setFormError(undefined);
          }}
          keyboardType="decimal-pad"
          error={formError}
        />

        <View style={styles.cropSelectorGroup}>
          <Text style={[styles.cropSelectorLabel, { color: colors.textPrimary }]}>
            Crop Thumbnail
          </Text>
          <View style={styles.cropChipRow}>
            {CROP_OPTIONS.map((opt) => {
              const selected = newCropType === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setNewCropType(opt.value)}
                  style={[
                    styles.cropChip,
                    {
                      backgroundColor: selected ? colors.primary : colors.elevatedSurface,
                      borderColor: selected ? colors.primary : colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.cropChipText,
                      { color: selected ? colors.onPrimary : colors.textPrimary },
                    ]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <PrimaryButton title="Save Section" onPress={handleCreateSection} />
      </ThemedDialogModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  heroContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    zIndex: 2,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  brandIconBox: {
    width: 40,
    height: 40,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTextCol: {
    flex: 1,
  },
  brandTitle: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  brandSubtitle: {
    fontSize: 10.5,
    fontWeight: '500',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  welcomeBanner: {
    marginTop: Spacing.lg,
    minHeight: 112,
    justifyContent: 'center',
    position: 'relative',
  },
  heroIllustrationLayer: {
    position: 'absolute',
    right: -16,
    bottom: -14,
    width: 270,
    height: 132,
  },
  welcomeTextBlock: {
    maxWidth: '64%',
    gap: 6,
    zIndex: 2,
    paddingBottom: Spacing.sm,
  },
  welcomeHeading: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  welcomeSubtext: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  contentBody: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  sectionTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  sectionLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sectionLinkText: {
    fontSize: 13,
    fontWeight: '600',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  kpiCard: {
    width: '48.6%',
    borderRadius: Radii.lg,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardElevation: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
    },
    android: {
      elevation: 1.5,
    },
    default: {},
  }),
  kpiIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kpiTextCol: {
    flex: 1,
    gap: 1,
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  kpiLabel: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '500',
  },
  motorCard: {
    borderRadius: Radii.xl,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  motorTextCol: {
    flex: 1,
    gap: 2,
  },
  motorLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  motorStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  motorStatusText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  motorDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  motorSubtext: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  sinceBadge: {
    borderRadius: Radii.md,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sinceLabel: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  sinceTime: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  sectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  sectionCard: {
    width: '48.6%',
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cropThumbnail: {
    width: 56,
    height: 82,
    borderRadius: 10,
  },
  sectionCardBody: {
    flex: 1,
    gap: 3,
  },
  sectionCode: {
    fontSize: 10,
    fontWeight: '500',
  },
  sectionName: {
    fontSize: 13,
    fontWeight: '700',
  },
  sectionMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  acresRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flexShrink: 1,
  },
  acresText: {
    fontSize: 11,
    fontWeight: '500',
  },
  chevronCircle: {
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: Radii.full,
    marginTop: 2,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  addSectionCard: {
    borderRadius: Radii.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    paddingVertical: 14,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  addSectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  plusCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  addSectionSubtext: {
    fontSize: 12,
    fontWeight: '500',
  },
  modalList: {
    gap: Spacing.sm,
  },
  alertRow: {
    borderRadius: Radii.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: 3,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  alertDetail: {
    fontSize: 12,
    lineHeight: 17,
  },
  cropSelectorGroup: {
    gap: 6,
  },
  cropSelectorLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  cropChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cropChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  cropChipText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
});
