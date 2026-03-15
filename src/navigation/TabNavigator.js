// TabNavigator.js
// Defines the bottom tab bar that lets users switch between the five main screens.
// Tab icons and colors are theme-aware — they update instantly when dark mode toggles.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // React Navigation tab factory
import { useTheme } from '../theme/ThemeContext'; // provides current color palette
import DashboardScreen from '../screens/DashboardScreen';
import SavedScreen     from '../screens/SavedScreen';
import LearnScreen     from '../screens/LearnScreen';
import QuizScreen      from '../screens/QuizScreen';
import SettingsScreen  from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator(); // creates the Tab.Navigator and Tab.Screen components

// Maps each screen name to its active/inactive emoji icons and display label
const TAB_ICONS = {
  Dashboard: { active: '⊞', inactive: '⊟', label: 'Dashboard' },
  Saved:     { active: '★', inactive: '☆', label: 'Saved' },
  Learn:     { active: '📖', inactive: '📄', label: 'Learn' },
  Quiz:      { active: '⚡', inactive: '◎', label: 'Quiz' },
  Settings:  { active: '⚙', inactive: '○', label: 'Settings' },
};

// Custom tab icon component — renders the emoji + label with theme-appropriate colors
function TabIcon({ name, focused }) {
  const { colors } = useTheme(); // read the current palette so colors update with dark mode
  const config = TAB_ICONS[name]; // look up icon/label config for this tab
  return (
    <View style={styles.tabIconWrapper}>
      {/* Show active or inactive icon depending on whether this tab is selected */}
      <Text style={[styles.tabIconText, { color: focused ? colors.primary : colors.textMuted }]}>
        {focused ? config.active : config.inactive}
      </Text>
      {/* Label below the icon — bolder weight when active */}
      <Text style={[styles.tabLabel, { color: focused ? colors.primary : colors.textMuted, fontWeight: focused ? '700' : '500' }]}>
        {config.label}
      </Text>
    </View>
  );
}

export default function TabNavigator() {
  const { colors } = useTheme(); // needed to set the tab bar background and border colors

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // each screen manages its own header/safe area
        tabBarStyle: {
          backgroundColor:  colors.tabBar,       // adapts to dark/light mode
          borderTopColor:   colors.tabBarBorder, // thin separator line above the tab bar
          borderTopWidth:   1,
          height:           72,   // tall enough for the icon + label + safe area padding
          paddingBottom:    8,
          paddingTop:       8,
          shadowColor:      '#000',
          shadowOffset:     { width: 0, height: -4 }, // shadow above the bar (upward direction)
          shadowOpacity:    0.06,
          shadowRadius:     12,
          elevation:        10, // Android equivalent of the iOS shadow above
        },
        tabBarShowLabel: false, // we render our own label inside TabIcon, so hide the default one
      }}
    >
      {/* Each Tab.Screen maps a route name to a screen component and injects a custom icon */}
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarIcon: ({ focused }) => <TabIcon name="Dashboard" focused={focused} /> }} />
      <Tab.Screen name="Saved"     component={SavedScreen}     options={{ tabBarIcon: ({ focused }) => <TabIcon name="Saved"     focused={focused} /> }} />
      <Tab.Screen name="Learn"     component={LearnScreen}     options={{ tabBarIcon: ({ focused }) => <TabIcon name="Learn"     focused={focused} /> }} />
      <Tab.Screen name="Quiz"      component={QuizScreen}      options={{ tabBarIcon: ({ focused }) => <TabIcon name="Quiz"      focused={focused} /> }} />
      <Tab.Screen name="Settings"  component={SettingsScreen}  options={{ tabBarIcon: ({ focused }) => <TabIcon name="Settings"  focused={focused} /> }} />
    </Tab.Navigator>
  );
}

// Static styles that don't depend on the theme (layout dimensions, not colors)
const styles = StyleSheet.create({
  tabIconWrapper: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  tabIconText:   { fontSize: 22, marginBottom: 2 }, // emoji icon size
  tabLabel:      { fontSize: 10 },                  // small label below the icon
});
