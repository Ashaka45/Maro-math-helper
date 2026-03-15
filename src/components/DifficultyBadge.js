// DifficultyBadge.js
// A small colored pill label that shows the difficulty of a problem (Easy / Medium / Hard).
// Colors automatically switch between light and dark variants based on the current theme.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeContext'; // provides isDark flag

// Per-difficulty color config — each entry has a light and dark background/foreground pair
const difficultyConfig = {
  Easy:   { lightBg: '#DCFCE7', lightFg: '#16A34A', darkBg: '#052E16', darkFg: '#4ADE80' }, // green tones
  Medium: { lightBg: '#FEF3C7', lightFg: '#D97706', darkBg: '#1C0A00', darkFg: '#FDE68A' }, // amber tones
  Hard:   { lightBg: '#FEE2E2', lightFg: '#DC2626', darkBg: '#450A0A', darkFg: '#F87171' }, // red tones
};

export default function DifficultyBadge({ difficulty }) {
  const { isDark } = useTheme(); // true when dark mode is on
  // Fall back to Medium colors if an unrecognized difficulty string is passed in
  const cfg = difficultyConfig[difficulty] || difficultyConfig.Medium;
  return (
    // Choose the dark or light background based on the current theme
    <View style={[styles.badge, { backgroundColor: isDark ? cfg.darkBg : cfg.lightBg }]}>
      {/* Choose the dark or light text color to maintain contrast */}
      <Text style={[styles.text, { color: isDark ? cfg.darkFg : cfg.lightFg }]}>{difficulty}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 }, // rounded pill shape
  text:  { fontSize: 11, fontWeight: '600' },                            // compact, semi-bold label
});
