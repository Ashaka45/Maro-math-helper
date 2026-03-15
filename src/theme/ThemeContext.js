// ThemeContext.js
// Provides app-wide dark/light mode. Any component can call useTheme()
// to get the current color palette and toggle function.

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors as lightColors, darkColors } from './colors';

const THEME_KEY = 'math_helper_dark_mode'; // AsyncStorage key for persisting the user's choice

// Default context shape — overridden by ThemeProvider below
export const ThemeContext = createContext({
  isDark: false,
  toggleDark: () => {},
  colors: lightColors,
});

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false); // starts light until storage is read

  // On mount, load the saved preference so the theme survives app restarts
  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((val) => {
      if (val === 'true') setIsDark(true);
    });
  }, []);

  // Flip the mode and save the new value to storage
  const toggleDark = async () => {
    const next = !isDark;
    setIsDark(next);
    await AsyncStorage.setItem(THEME_KEY, String(next));
  };

  // useMemo so the context object only changes when isDark actually changes,
  // preventing unnecessary re-renders in every consumer
  const value = useMemo(
    () => ({ isDark, toggleDark, colors: isDark ? darkColors : lightColors }),
    [isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Convenience hook — call this inside any component instead of useContext(ThemeContext)
export function useTheme() {
  return useContext(ThemeContext);
}
