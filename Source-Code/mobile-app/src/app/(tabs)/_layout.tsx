import { Tabs } from 'expo-router';
import { ChartColumn, House, Scan, User } from 'lucide-react-native';
import React, { type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Radii } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export const unstable_settings = {
  anchor: 'index',
};

type CustomTabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const VISIBLE_TABS = new Set(['index', 'disease-detector', 'activity', 'settings']);

function FarmTabBar({ state, descriptors, emitter, navigateToTab, insets }: CustomTabBarProps) {
  const { colors } = useTheme();
  const activeRouteName = state.routes[state.index]?.name;
  const visibleRoutes = state.routes.filter((route) => VISIBLE_TABS.has(route.name));

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.tabBarContainer,
        {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}>
      {visibleRoutes.map((route) => {
        const descriptor = descriptors[route.key];
        const { options } = descriptor;
        const focused =
          activeRouteName === route.name ||
          (route.name === 'index' && activeRouteName === 'farm-workspace');

        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : options.title ?? route.name;

        const tintColor = focused ? colors.primary : colors.textSecondary;

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!event.defaultPrevented && activeRouteName !== route.name) {
            navigateToTab(route.key);
          }
        };

        const onLongPress = () => {
          emitter.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            style={({ pressed }) => [styles.tabItem, pressed && styles.tabPressed]}>
            <View style={styles.iconSlot}>
              {options.tabBarIcon
                ? options.tabBarIcon({ focused, color: tintColor, size: 22 })
                : null}
            </View>
            <Text
              numberOfLines={1}
              style={[
                styles.tabLabel,
                {
                  color: tintColor,
                  fontWeight: focused ? '700' : '500',
                },
              ]}>
              {label}
            </Text>
            <View
              style={[
                styles.activeBar,
                { backgroundColor: focused ? colors.primary : 'transparent' },
              ]}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <FarmTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <House size={size} color={color} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="disease-detector"
        options={{
          title: 'Scan',
          tabBarIcon: ({ color, size }) => (
            <Scan size={size} color={color} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'Activity',
          tabBarIcon: ({ color, size }) => (
            <ChartColumn size={size} color={color} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <User size={size} color={color} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="farm-workspace"
        options={{
          title: 'Farm Workspace',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPressed: {
    opacity: 0.78,
  },
  iconSlot: {
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
  activeBar: {
    marginTop: 6,
    width: 44,
    height: 3.5,
    borderRadius: Radii.full,
  },
});
