import { type ImageSource } from 'expo-image';
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type CropType = 'cotton' | 'soybean' | 'tomato' | 'chilli';
export type WateringMethod = 'drip' | 'sprinkler' | 'direct_pipe' | 'manual';

export interface FarmSection {
  id: string;
  sectionCode: string;
  name: string;
  cropType: CropType;
  areaAcres: number;
  soilType: string;
  growthStage: string;
  status: 'healthy' | 'needs_check';
  irrigationActive: boolean;
  moisturePercent: number;
  channelName: string;
  wateringMethods: WateringMethod[];
  scheduleLabel: string;
  lastMotorAgo: string;
  lastMoistureAgo: string;
}

export interface AddFarmSectionInput {
  name: string;
  areaAcres: number;
  cropType: CropType;
}

export interface ActivityEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  tone: 'green' | 'amber' | 'neutral';
}

export const CROP_THUMBNAILS: Record<CropType, ImageSource> = {
  cotton: require('@/assets/images/crops/cotton-farm.jpg'),
  soybean: require('@/assets/images/crops/soybean-farm.jpg'),
  tomato: require('@/assets/images/crops/tomato-farm.jpg'),
  chilli: require('@/assets/images/crops/chilli-farm.jpg'),
};

const INITIAL_SECTIONS: FarmSection[] = [
  {
    id: 'sec-01',
    sectionCode: 'Section 01',
    name: 'Cotton Farm',
    cropType: 'cotton',
    areaAcres: 2,
    soilType: 'Black Soil',
    growthStage: 'Vegetative',
    status: 'healthy',
    irrigationActive: false,
    moisturePercent: 32,
    channelName: 'Drip Line',
    wateringMethods: ['drip', 'sprinkler'],
    scheduleLabel: 'Tomorrow • 6:00 AM',
    lastMotorAgo: '2h ago',
    lastMoistureAgo: '2h ago',
  },
  {
    id: 'sec-02',
    sectionCode: 'Section 02',
    name: 'Soybean Farm',
    cropType: 'soybean',
    areaAcres: 1.5,
    soilType: 'Loamy Soil',
    growthStage: 'Flowering',
    status: 'healthy',
    irrigationActive: true,
    moisturePercent: 64,
    channelName: 'Sprinkler',
    wateringMethods: ['sprinkler'],
    scheduleLabel: 'Daily • 6:30 AM',
    lastMotorAgo: 'Active',
    lastMoistureAgo: '15m ago',
  },
  {
    id: 'sec-03',
    sectionCode: 'Section 03',
    name: 'Tomato Farm',
    cropType: 'tomato',
    areaAcres: 1,
    soilType: 'Red Loam',
    growthStage: 'Fruiting',
    status: 'needs_check',
    irrigationActive: false,
    moisturePercent: 34,
    channelName: 'Pumpset',
    wateringMethods: ['drip'],
    scheduleLabel: 'Today • 5:30 PM',
    lastMotorAgo: '4h ago',
    lastMoistureAgo: '30m ago',
  },
  {
    id: 'sec-04',
    sectionCode: 'Section 04',
    name: 'Chilli Farm',
    cropType: 'chilli',
    areaAcres: 0.5,
    soilType: 'Sandy Loam',
    growthStage: 'Seedling',
    status: 'healthy',
    irrigationActive: true,
    moisturePercent: 71,
    channelName: 'Direct Pipe',
    wateringMethods: ['direct_pipe'],
    scheduleLabel: 'Tomorrow • 7:00 AM',
    lastMotorAgo: 'Active',
    lastMoistureAgo: '10m ago',
  },
];

const INITIAL_EVENTS: ActivityEvent[] = [
  {
    id: 'evt-1',
    time: '04:15 PM',
    title: 'Main Pumpset Activated',
    detail: 'Watering started for Soybean Farm & Chilli Farm zones',
    tone: 'green',
  },
  {
    id: 'evt-2',
    time: '03:40 PM',
    title: 'Tomato Farm Needs Check',
    detail: 'Soil moisture dropped to 34% • Leaf scan recommended',
    tone: 'amber',
  },
  {
    id: 'evt-3',
    time: '01:20 PM',
    title: 'Firebase RTDB Synced',
    detail: 'ESP32 telemetry uploaded (DHT11 29.4°C • FC-37 Dry)',
    tone: 'neutral',
  },
];

interface FarmContextValue {
  sections: FarmSection[];
  events: ActivityEvent[];
  motorActive: boolean;
  motorSince: string;
  unreadAlerts: number;
  totalAreaAcres: number;
  totalCrops: number;
  totalSections: number;
  activeIrrigationZones: number;
  toggleMotor: () => void;
  toggleSectionIrrigation: (sectionId: string) => void;
  toggleWateringMethod: (sectionId: string, method: WateringMethod) => void;
  updateSectionSchedule: (sectionId: string, scheduleLabel: string) => void;
  addFarmSection: (input: AddFarmSectionInput) => void;
  markAlertsRead: () => void;
}

const FarmContext = createContext<FarmContextValue | undefined>(undefined);

function formatCurrentTime(): string {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${suffix}`;
}

export function FarmProvider({ children }: { children: React.ReactNode }) {
  const [sections, setSections] = useState<FarmSection[]>(INITIAL_SECTIONS);
  const [events, setEvents] = useState<ActivityEvent[]>(INITIAL_EVENTS);
  const [motorActive, setMotorActive] = useState(true);
  const [motorSince, setMotorSince] = useState('04:15 PM');
  const [unreadAlerts, setUnreadAlerts] = useState(1);

  const toggleMotor = useCallback(() => {
    const timestamp = formatCurrentTime();
    setMotorActive((prev) => {
      const next = !prev;
      setMotorSince(timestamp);
      setEvents((existing) => [
        {
          id: `evt-${Date.now()}`,
          time: timestamp,
          title: next ? 'Main Pumpset Activated' : 'Main Pumpset Paused',
          detail: next
            ? 'Watering resumed via ESP32 relay channel'
            : 'Motor switched to standby mode',
          tone: next ? 'green' : 'neutral',
        },
        ...existing,
      ]);
      return next;
    });
  }, []);

  const toggleSectionIrrigation = useCallback((sectionId: string) => {
    const timestamp = formatCurrentTime();
    setSections((prev) =>
      prev.map((section) => {
        if (section.id !== sectionId) {
          return section;
        }
        const nextActive = !section.irrigationActive;
        setEvents((existing) => [
          {
            id: `evt-${Date.now()}-${section.id}`,
            time: timestamp,
            title: `${section.name} • Motor ${nextActive ? 'ON' : 'OFF'}`,
            detail: `Soil moisture at ${section.moisturePercent}%`,
            tone: nextActive ? 'green' : 'neutral',
          },
          ...existing,
        ]);
        return {
          ...section,
          irrigationActive: nextActive,
          lastMotorAgo: 'Just now',
        };
      })
    );
  }, []);

  const toggleWateringMethod = useCallback(
    (sectionId: string, method: WateringMethod) => {
      setSections((prev) =>
        prev.map((section) => {
          if (section.id !== sectionId) {
            return section;
          }
          const exists = section.wateringMethods.includes(method);
          if (exists && section.wateringMethods.length === 1) {
            // Keep at least one watering method configured per section.
            return section;
          }
          const nextMethods = exists
            ? section.wateringMethods.filter((m) => m !== method)
            : [...section.wateringMethods, method];
          return { ...section, wateringMethods: nextMethods };
        })
      );
    },
    []
  );

  const updateSectionSchedule = useCallback(
    (sectionId: string, scheduleLabel: string) => {
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId ? { ...section, scheduleLabel } : section
        )
      );
    },
    []
  );

  const addFarmSection = useCallback((input: AddFarmSectionInput) => {
    const timestamp = formatCurrentTime();
    setSections((prev) => {
      const nextNum = String(prev.length + 1).padStart(2, '0');
      const channels = ['Drip Line', 'Sprinkler', 'Pumpset', 'Direct Pipe'];
      const newSection: FarmSection = {
        id: `sec-${Date.now()}`,
        sectionCode: `Section ${nextNum}`,
        name: input.name.trim(),
        cropType: input.cropType,
        areaAcres: input.areaAcres,
        soilType: 'Black Soil',
        growthStage: 'Vegetative',
        status: 'healthy',
        irrigationActive: false,
        moisturePercent: 60,
        channelName: channels[prev.length % channels.length],
        wateringMethods: ['drip'],
        scheduleLabel: 'Tomorrow • 6:00 AM',
        lastMotorAgo: 'Just added',
        lastMoistureAgo: 'Just now',
      };
      setEvents((existing) => [
        {
          id: `evt-${Date.now()}`,
          time: timestamp,
          title: `Added ${newSection.sectionCode}: ${newSection.name}`,
          detail: `${newSection.areaAcres} ${newSection.areaAcres === 1 ? 'Acre' : 'Acres'} assigned to ${newSection.channelName}`,
          tone: 'green',
        },
        ...existing,
      ]);
      return [...prev, newSection];
    });
  }, []);

  const markAlertsRead = useCallback(() => {
    setUnreadAlerts(0);
  }, []);

  const totalAreaAcres = useMemo(
    () => sections.reduce((sum, item) => sum + item.areaAcres, 0),
    [sections]
  );

  const activeIrrigationZones = useMemo(
    () => sections.filter((item) => item.irrigationActive).length,
    [sections]
  );

  const value = useMemo<FarmContextValue>(
    () => ({
      sections,
      events,
      motorActive,
      motorSince,
      unreadAlerts,
      totalAreaAcres,
      totalCrops: sections.length,
      totalSections: sections.length,
      activeIrrigationZones,
      toggleMotor,
      toggleSectionIrrigation,
      toggleWateringMethod,
      updateSectionSchedule,
      addFarmSection,
      markAlertsRead,
    }),
    [
      sections,
      events,
      motorActive,
      motorSince,
      unreadAlerts,
      totalAreaAcres,
      activeIrrigationZones,
      toggleMotor,
      toggleSectionIrrigation,
      toggleWateringMethod,
      updateSectionSchedule,
      addFarmSection,
      markAlertsRead,
    ]
  );

  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>;
}

export function useFarm(): FarmContextValue {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
}
