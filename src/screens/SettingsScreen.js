// SettingsScreen.js
// App settings and user profile. Shows a profile card when logged in,
// or a "Sign In" prompt when not. Allows toggling dark mode and managing preferences.

import React, { useState, useContext, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  Modal,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native'; // used to navigate after logout
import { useTheme } from '../theme/ThemeContext';
import { AuthContext } from '../../App'; // provides session, logout(), and showAuth()

const APP_VERSION = 'Maro-Math Helper v1.0.0 • SDK 54'; // displayed at the bottom of the screen
const TOPICS = ['Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry', 'Number Theory'];

export default function SettingsScreen() {
  const { session, logout, showAuth } = useContext(AuthContext); // read auth state from root
  const navigation = useNavigation();                            // needed to go to Dashboard after logout
  const { colors, isDark, toggleDark } = useTheme();            // dark mode state and toggle
  const styles = useMemo(() => makeStyles(colors), [colors]);   // rebuild styles when theme changes

  // Local UI state for the preference settings (not persisted in this demo)
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [sound, setSound]                 = useState(true);
  const [haptics, setHaptics]             = useState(true);
  const [selectedGrade, setSelectedGrade] = useState('High School');
  const [selectedTopics, setSelectedTopics] = useState(['Algebra', 'Calculus']);
  const [dailyGoal, setDailyGoal]         = useState(10); // in problems/day
  const [privacyVisible, setPrivacyVisible] = useState(false); // controls the Privacy Policy modal

  // Adds or removes a topic from the selection by toggling its presence in the array
  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const grades = ['Middle School', 'High School', 'College', 'Advanced'];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Profile Card — shown when logged in; replaced by a sign-in prompt when logged out */}
        {session ? (
          <View style={styles.profileCard}>
            {/* Avatar circle showing the first letter of the user's name */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{session.name?.[0]?.toUpperCase() ?? '?'}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{session.name}</Text>
              <Text style={styles.profileEmail}>{session.email}</Text>
              {/* XP/level badge — static placeholder for a future gamification feature */}
              <View style={styles.profileBadge}>
                <Text style={styles.profileBadgeText}>⭐ Level 5 • 1,240 XP</Text>
              </View>
            </View>
            {/* Edit button — placeholder for a future edit-profile flow */}
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Tappable sign-in card shown to guests — opens the auth modal via showAuth()
          <TouchableOpacity style={styles.signInCard} onPress={showAuth}>
            <View style={styles.signInCardLeft}>
              <Text style={styles.signInCardIcon}>👤</Text>
              <View>
                <Text style={styles.signInCardTitle}>Sign In / Create Account</Text>
                <Text style={styles.signInCardSub}>Save progress and access history</Text>
              </View>
            </View>
            <Text style={styles.signInCardArrow}>›</Text>
          </TouchableOpacity>
        )}

        {/* Learning Preferences ─────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Learning Preferences</Text>
        <View style={styles.section}>
          <Text style={styles.settingLabel}>Grade Level</Text>
          {/* Pill chips — only one grade can be selected at a time */}
          <View style={styles.gradeChips}>
            {grades.map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.gradeChip, selectedGrade === g && styles.gradeChipActive]}
                onPress={() => setSelectedGrade(g)}
              >
                <Text style={[styles.gradeChipText, selectedGrade === g && styles.gradeChipTextActive]}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.divider} />

          {/* Daily goal stepper — increments/decrements by 5, clamped between 5 and 50 */}
          <Text style={styles.settingLabel}>Daily Goal</Text>
          <View style={styles.goalRow}>
            <TouchableOpacity style={styles.goalBtn} onPress={() => setDailyGoal(Math.max(5, dailyGoal - 5))}>
              <Text style={styles.goalBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.goalDisplay}>
              <Text style={styles.goalValue}>{dailyGoal}</Text>
              <Text style={styles.goalUnit}>problems/day</Text>
            </View>
            <TouchableOpacity style={styles.goalBtn} onPress={() => setDailyGoal(Math.min(50, dailyGoal + 5))}>
              <Text style={styles.goalBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Multi-select topic chips — multiple topics can be active at the same time */}
          <Text style={styles.settingLabel}>Favorite Topics</Text>
          <View style={styles.topicsWrap}>
            {TOPICS.map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.topicChip, selectedTopics.includes(t) && styles.topicChipActive]}
                onPress={() => toggleTopic(t)}
              >
                <Text style={[styles.topicChipText, selectedTopics.includes(t) && styles.topicChipTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notifications ───────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.section}>
          <SettingRow icon="🔔" label="Push Notifications" description="Get updates and reminders" value={notifications} onToggle={setNotifications} />
          <View style={styles.divider} />
          <SettingRow icon="⏰" label="Daily Reminder"     description="Remind me to study every day" value={dailyReminder} onToggle={setDailyReminder} />
        </View>

        {/* Appearance ──────────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.section}>
          {/* Dark mode toggle — wired directly to ThemeContext so it changes the whole app instantly */}
          <SettingRow icon="🌙" label="Dark Mode" description="Easy on the eyes at night" value={isDark} onToggle={toggleDark} />
        </View>

        {/* Sound & Haptics ─────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Sound & Haptics</Text>
        <View style={styles.section}>
          <SettingRow icon="🔊" label="Sound Effects"   description="Play sounds for correct answers" value={sound}   onToggle={setSound} />
          <View style={styles.divider} />
          <SettingRow icon="📳" label="Haptic Feedback" description="Vibrate on interactions"        value={haptics} onToggle={setHaptics} />
        </View>

        {/* Account ─────────────────────────────────────────────────────────── */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.section}>
          {[
            { icon: '📊', label: 'My Statistics', arrow: true, onPress: null },
            { icon: '🏆', label: 'Achievements',  arrow: true, onPress: null },
            { icon: '🔒', label: 'Privacy Policy', arrow: true, onPress: () => setPrivacyVisible(true) },
            { icon: '💬', label: 'Send Feedback', arrow: true, onPress: null },
          ].map((item, idx) => (
            <React.Fragment key={item.label}>
              {idx > 0 && <View style={styles.divider} />}
              <TouchableOpacity style={styles.menuRow} onPress={item.onPress ?? undefined}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.arrow && <Text style={styles.menuArrow}>›</Text>}
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </View>

        {/* Sign Out button — only rendered when a user is logged in */}
        {session && (
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() =>
              Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Sign Out',
                  style: 'destructive',
                  // logout() removes the session from AsyncStorage and clears AuthContext state.
                  // navigate('Dashboard') ensures the user lands on a usable screen, not Settings.
                  onPress: () => { logout(); navigation.navigate('Dashboard'); },
                },
              ])
            }
          >
            <Text style={styles.logoutBtnText}>Sign Out</Text>
          </TouchableOpacity>
        )}

        {/* Privacy Policy Modal */}
        <Modal
          visible={privacyVisible}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={() => setPrivacyVisible(false)}
        >
          <SafeAreaView style={styles.safe}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Privacy Policy</Text>
              <TouchableOpacity onPress={() => setPrivacyVisible(false)} style={styles.modalCloseBtn}>
                <Text style={styles.modalCloseText}>Done</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <Text style={styles.policyDate}>Last updated: March 2025</Text>

              <Text style={styles.policyHeading}>1. Information We Collect</Text>
              <Text style={styles.policyBody}>
                Maro-Math Helper collects only the information you provide directly when creating an account — your name, email address, and password. We do not collect location data, device identifiers, or any information without your knowledge.
              </Text>

              <Text style={styles.policyHeading}>2. How We Use Your Information</Text>
              <Text style={styles.policyBody}>
                Your information is used solely to identify your account and associate saved problems and progress with your profile. We do not sell, rent, or share your personal information with third parties for marketing purposes.
              </Text>

              <Text style={styles.policyHeading}>3. Data Storage</Text>
              <Text style={styles.policyBody}>
                All account data is stored locally on your device using AsyncStorage. No personal data is transmitted to or stored on external servers by this app. Math problems you scan are analyzed via the OpenAI API — only the image content is sent, never your account details.
              </Text>

              <Text style={styles.policyHeading}>4. Third-Party Services</Text>
              <Text style={styles.policyBody}>
                This app uses the following third-party services, each with their own privacy policies:{'\n\n'}
                • <Text style={styles.policyLink} onPress={() => Linking.openURL('https://openai.com/policies/privacy-policy')}>OpenAI</Text> — processes math problem images for analysis.{'\n'}
                • <Text style={styles.policyLink} onPress={() => Linking.openURL('https://www.emailjs.com/legal/privacy-policy/')}>EmailJS</Text> — sends the welcome email on account creation.
              </Text>

              <Text style={styles.policyHeading}>5. Children's Privacy</Text>
              <Text style={styles.policyBody}>
                Maro-Math Helper is designed for educational use and is suitable for users of all ages. We do not knowingly collect personal information from children under 13 beyond what is necessary to use the app's features.
              </Text>

              <Text style={styles.policyHeading}>6. Your Rights</Text>
              <Text style={styles.policyBody}>
                You can delete your account data at any time by tapping "Clear All" in the Saved screen or signing out. Since data is stored locally, uninstalling the app permanently removes all stored information.
              </Text>

              <Text style={styles.policyHeading}>7. Contact</Text>
              <Text style={styles.policyBody}>
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <Text style={styles.policyLink} onPress={() => Linking.openURL('mailto:support@maromath.app')}>
                  support@maromath.app
                </Text>
                .
              </Text>

              <View style={{ height: 40 }} />
            </ScrollView>
          </SafeAreaView>
        </Modal>

        <Text style={styles.version}>{APP_VERSION}</Text>
        <View style={{ height: 24 }} /> {/* bottom padding */}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── SettingRow ───────────────────────────────────────────────────────────────
// Reusable row component: emoji icon, label + optional description, and a Switch toggle.
function SettingRow({ icon, label, description, value, onToggle }) {
  const { colors } = useTheme();
  return (
    <View style={settingRowStyle.row}>
      <Text style={settingRowStyle.icon}>{icon}</Text>
      <View style={settingRowStyle.info}>
        <Text style={[settingRowStyle.label, { color: colors.text }]}>{label}</Text>
        {description ? <Text style={[settingRowStyle.desc, { color: colors.textMuted }]}>{description}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.border, true: colors.primaryLight }} // track colors for off/on states
        thumbColor={value ? colors.primary : colors.white}               // thumb changes color when toggled
      />
    </View>
  );
}

// Static styles for SettingRow — these don't depend on theme colors
const settingRowStyle = StyleSheet.create({
  row:  { flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 20, marginRight: 14 },
  info: { flex: 1 },
  label:{ fontSize: 14, fontWeight: '600' },
  desc: { fontSize: 12, marginTop: 1 },
});

// makeStyles receives the live color palette so all colors update with dark mode
const makeStyles = (colors) => StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, paddingHorizontal: 20 },
  header: { paddingTop: 20, marginBottom: 20 },
  title:  { fontSize: 26, fontWeight: '800', color: colors.text },

  // Profile card (shown when logged in)
  profileCard:       { backgroundColor: colors.surface, borderRadius: 18, padding: 18, flexDirection: 'row', alignItems: 'center', marginBottom: 24, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  avatar:            { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText:        { fontSize: 24, fontWeight: '800', color: colors.white },
  profileInfo:       { flex: 1 },
  profileName:       { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 2 },
  profileEmail:      { fontSize: 12, color: colors.textMuted, marginBottom: 6 },
  profileBadge:      { backgroundColor: colors.xpBg, borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  profileBadgeText:  { fontSize: 11, fontWeight: '600', color: colors.accent },
  editBtn:           { borderWidth: 1.5, borderColor: colors.primary, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7 },
  editBtnText:       { fontSize: 13, fontWeight: '600', color: colors.primary },

  // Sign-in card (shown when logged out)
  signInCard:        { backgroundColor: colors.surface, borderRadius: 18, padding: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3, borderWidth: 1.5, borderColor: colors.primary + '30' },
  signInCardLeft:    { flexDirection: 'row', alignItems: 'center', gap: 14 },
  signInCardIcon:    { fontSize: 28 },
  signInCardTitle:   { fontSize: 15, fontWeight: '700', color: colors.primary },
  signInCardSub:     { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  signInCardArrow:   { fontSize: 26, color: colors.primary },

  // Section labels and card containers
  sectionTitle:  { fontSize: 13, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10, marginTop: 4 },
  section:       { backgroundColor: colors.surface, borderRadius: 16, padding: 16, marginBottom: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 2 },
  settingLabel:  { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 10 },

  // Grade level chips
  gradeChips:         { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  gradeChip:          { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1.5, borderColor: colors.border },
  gradeChipActive:    { backgroundColor: colors.primary, borderColor: colors.primary },
  gradeChipText:      { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  gradeChipTextActive:{ color: colors.white },

  divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 },

  // Daily goal stepper
  goalRow:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20 },
  goalBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: colors.border },
  goalBtnText: { fontSize: 22, color: colors.primary, fontWeight: '700', lineHeight: 28 },
  goalDisplay: { alignItems: 'center' },
  goalValue:   { fontSize: 28, fontWeight: '800', color: colors.primary },
  goalUnit:    { fontSize: 12, color: colors.textMuted },

  // Favorite topic multi-select chips
  topicsWrap:         { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  topicChip:          { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1.5, borderColor: colors.border },
  topicChipActive:    { backgroundColor: colors.primaryLight + '25', borderColor: colors.primary },
  topicChipText:      { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  topicChipTextActive:{ color: colors.primary },

  // Account menu rows (My Statistics, Achievements, etc.)
  menuRow:   { flexDirection: 'row', alignItems: 'center', paddingVertical: 2 },
  menuIcon:  { fontSize: 20, marginRight: 14 },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.text },
  menuArrow: { fontSize: 22, color: colors.textMuted },

  // Red "Sign Out" button — uses errorBg for a subtle danger indicator
  logoutBtn:     { backgroundColor: colors.errorBg, borderRadius: 14, padding: 16, alignItems: 'center', marginBottom: 16 },
  logoutBtnText: { color: colors.danger, fontSize: 15, fontWeight: '700' },

  // App version string at the very bottom
  version: { textAlign: 'center', fontSize: 12, color: colors.textMuted, marginBottom: 8 },

  // Privacy Policy modal
  modalHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  modalTitle:    { fontSize: 20, fontWeight: '800', color: colors.text },
  modalCloseBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: colors.primary },
  modalCloseText:{ fontSize: 13, fontWeight: '700', color: colors.white },
  modalScroll:   { flex: 1, paddingHorizontal: 20, paddingTop: 20 },

  // Policy content
  policyDate:    { fontSize: 12, color: colors.textMuted, marginBottom: 20 },
  policyHeading: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 20, marginBottom: 8 },
  policyBody:    { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },
  policyLink:    { color: colors.primary, fontWeight: '600', textDecorationLine: 'underline' },
});
