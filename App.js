// App.js — Root of the application.
// Responsibilities:
//   1. Wrap everything in ThemeProvider (dark/light mode) and SafeAreaProvider
//   2. Hold authentication state (session) and expose it via AuthContext
//   3. Render the tab navigator; show the auth modal on top when needed

import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import TabNavigator from './src/navigation/TabNavigator';
import AuthScreen from './src/screens/AuthScreen';
import { getSession, signOut } from './src/services/auth';
import { colors } from './src/theme/colors';

// AuthContext lets any screen access the current session, logout function,
// and showAuth() trigger without prop-drilling through the navigator
export const AuthContext = React.createContext({
  session: null,
  logout: () => {},
  showAuth: () => {},
});

// AppCore is a separate component so it can call useTheme() (a hook),
// which requires being rendered *inside* ThemeProvider
function AppCore({ loading, authVisible, onAuth, onHideAuth }) {
  const { isDark } = useTheme(); // read whether dark mode is active

  // Show a spinner while we check AsyncStorage for a saved session
  if (loading) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <>
      {/* StatusBar text is white in dark mode, dark in light mode */}
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* NavigationContainer theme controls the background of modals/sheets */}
      <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
        <TabNavigator />
      </NavigationContainer>

      {/* Auth modal slides up over the app when showAuth() is called */}
      <Modal
        visible={authVisible}
        animationType="slide"
        presentationStyle="pageSheet" // iOS sheet style; Android falls back to full modal
        onRequestClose={onHideAuth}   // Android back-button closes the modal
      >
        <AuthScreen onAuth={onAuth} onDismiss={onHideAuth} />
      </Modal>
    </>
  );
}

export default function App() {
  const [session, setSession] = useState(null);    // null = logged out
  const [loading, setLoading] = useState(true);    // true while reading storage
  const [authVisible, setAuthVisible] = useState(false); // controls the auth modal

  // On first launch, check if a session was saved from a previous run
  useEffect(() => {
    getSession().then((s) => {
      setSession(s);
      setLoading(false);
    });
  }, []);

  // Called after successful login or sign-up — stores the session and closes the modal
  const handleAuth = (s) => {
    setSession(s);
    setAuthVisible(false);
  };

  // Clears the session from AsyncStorage and state
  const handleLogout = async () => {
    await signOut();
    setSession(null);
  };

  return (
    // ThemeProvider must wrap everything so useTheme() works in any child
    <ThemeProvider>
      <AuthContext.Provider
        value={{ session, logout: handleLogout, showAuth: () => setAuthVisible(true) }}
      >
        <SafeAreaProvider>
          <AppCore
            loading={loading}
            authVisible={authVisible}
            onAuth={handleAuth}
            onHideAuth={() => setAuthVisible(false)}
          />
        </SafeAreaProvider>
      </AuthContext.Provider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  // Full-screen centered container shown while loading the saved session
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
