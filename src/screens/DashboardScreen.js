// DashboardScreen.js
// The home screen. Lets users scan a math problem (camera or photo library),
// sends it to GPT-4o, shows the AI analysis, and lets logged-in users save results.

import React, { useState, useCallback, useContext, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native'; // runs a callback every time this tab becomes active
import * as ImagePicker from 'expo-image-picker';           // handles camera and library access
import { useTheme } from '../theme/ThemeContext';            // current color palette
import MathAnalysisResult from '../components/MathAnalysisResult'; // renders the AI result cards
import { analyzeMathImage } from '../services/openai';      // calls GPT-4o vision API
import { saveScannedResult, getSavedProblems } from '../services/storage'; // local persistence
import { AuthContext } from '../../App';                    // session and showAuth() from root

export default function DashboardScreen() {
  const { session, showAuth } = useContext(AuthContext); // read login state and modal trigger
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]); // rebuild only on theme change

  const [photo, setPhoto]               = useState(null);  // URI of the selected/captured image
  const [analyzing, setAnalyzing]       = useState(false); // true while the API call is in-flight
  const [analysisResult, setAnalysisResult] = useState(null); // structured JSON from GPT-4o
  const [analysisError, setAnalysisError]   = useState(null); // error message string if API fails
  const [saving, setSaving]             = useState(false);  // true while saving to AsyncStorage
  const [savedCount, setSavedCount]     = useState(0);      // total number of saved problems
  const [recentSaved, setRecentSaved]   = useState([]);     // last 3 saved items for the preview list

  // Reload the saved count and recent list each time the user navigates back to this tab
  useFocusEffect(
    useCallback(() => {
      if (session) { // only fetch if the user is logged in (guests have no saved problems)
        getSavedProblems().then((items) => {
          setSavedCount(items.length);
          setRecentSaved(items.slice(0, 3)); // show only the 3 most recent
        });
      }
    }, [session])
  );

  // Requests OS-level permission for camera or photo library before trying to access them
  const requestPermission = async (type) => {
    if (Platform.OS === 'web') return true; // web doesn't need explicit permission prompts
    if (type === 'camera') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === 'granted';
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      return status === 'granted';
    }
  };

  // Opens the device camera; stores the captured photo URI in state if the user doesn't cancel
  const handleCamera = async () => {
    const ok = await requestPermission('camera');
    if (!ok) { Alert.alert('Permission needed', 'Camera access is required to take a photo.'); return; }
    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.85, allowsEditing: true, aspect: [4, 3] });
    if (!result.canceled) { setPhoto(result.assets[0].uri); setAnalysisResult(null); setAnalysisError(null); }
  };

  // Opens the photo library; clears any previous result so the new image starts fresh
  const handleLibrary = async () => {
    const ok = await requestPermission('library');
    if (!ok) { Alert.alert('Permission needed', 'Photo library access is required.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.85, allowsEditing: true, aspect: [4, 3] });
    if (!result.canceled) { setPhoto(result.assets[0].uri); setAnalysisResult(null); setAnalysisError(null); }
  };

  // Sends the selected photo to GPT-4o and stores the structured result
  const handleAnalyze = async () => {
    if (!photo) return;
    setAnalyzing(true); setAnalysisResult(null); setAnalysisError(null); // reset previous output
    try {
      const result = await analyzeMathImage(photo); // call the AI service
      setAnalysisResult(result);                    // store parsed JSON response
    } catch (err) {
      setAnalysisError(err.message || 'Something went wrong. Please try again.'); // show error banner
    } finally {
      setAnalyzing(false); // always clear the loading state
    }
  };

  // Persists the current photo + analysis to AsyncStorage and refreshes the recent list
  const handleSave = async () => {
    if (!photo || !analysisResult) return;
    setSaving(true);
    try {
      await saveScannedResult(photo, analysisResult); // write to storage
      const items = await getSavedProblems();         // reload full list to get updated count
      setSavedCount(items.length);
      setRecentSaved(items.slice(0, 3));
      Alert.alert('Saved!', 'This problem has been added to your Saved section.');
    } catch {
      Alert.alert('Error', 'Could not save the problem. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Resets all transient state so the user can start a new scan
  const handleClear = () => { setPhoto(null); setAnalysisResult(null); setAnalysisError(null); };

  // Formats an ISO date string into a readable "Jan 1, 2025" form for the recent items list
  const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header — shows user's name when logged in, or the app name for guests */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{session ? 'Welcome back 👋' : 'Hello 👋'}</Text>
            <Text style={styles.name}>{session ? session.name : 'Maro-Math Helper'}</Text>
          </View>
          {/* Saved count badge — only visible when the user is logged in */}
          {session && (
            <View style={styles.savedCountBadge}>
              <Text style={styles.savedCountNum}>{savedCount}</Text>
              <Text style={styles.savedCountLabel}>saved</Text>
            </View>
          )}
        </View>

        {/* Scan Widget — the main interactive area for uploading or photographing a problem */}
        <View style={styles.uploadWidget}>
          <View style={styles.uploadHeader}>
            <View>
              <Text style={styles.uploadTitle}>Scan a Problem</Text>
              <Text style={styles.uploadSubtitle}>Upload or photograph your homework</Text>
            </View>
            {/* Clear button appears after a photo is selected (hidden while analysis runs) */}
            {photo && !analyzing && (
              <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
                <Text style={styles.clearBtnText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Show image preview once a photo is selected, otherwise show the upload prompt */}
          {photo ? (
            <View style={styles.previewContainer}>
              <Image source={{ uri: photo }} style={styles.previewImage} resizeMode="cover" />
              <View style={styles.previewOverlay}>
                <View style={styles.previewBadge}>
                  <Text style={styles.previewBadgeText}>✓ Photo ready</Text>
                </View>
              </View>
              {/* Row of actions below the image: Retake / Replace / Analyze */}
              <View style={styles.previewActions}>
                <TouchableOpacity style={styles.previewActionBtn} onPress={handleCamera} disabled={analyzing}>
                  <Text style={styles.previewActionIcon}>📷</Text>
                  <Text style={styles.previewActionText}>Retake</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.previewActionBtn} onPress={handleLibrary} disabled={analyzing}>
                  <Text style={styles.previewActionIcon}>🖼️</Text>
                  <Text style={styles.previewActionText}>Replace</Text>
                </TouchableOpacity>
                {/* Analyze button shows a spinner while the API call is in-flight */}
                <TouchableOpacity
                  style={[styles.previewActionBtn, styles.analyzeBtn, analyzing && styles.analyzeBtnLoading]}
                  onPress={handleAnalyze}
                  disabled={analyzing}
                >
                  {analyzing ? <ActivityIndicator size="small" color={colors.primary} /> : <Text style={styles.previewActionIcon}>🔍</Text>}
                  <Text style={[styles.previewActionText, { color: colors.primary }]}>{analyzing ? 'Analyzing…' : 'Analyze'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            // Dashed-border empty state shown before any image is selected
            <View style={styles.uploadArea}>
              <Text style={styles.uploadIcon}>📐</Text>
              <Text style={styles.uploadPrompt}>Add a photo of your math problem</Text>
              <Text style={styles.uploadHint}>Supports handwritten and printed equations</Text>
              <View style={styles.uploadButtons}>
                <TouchableOpacity style={styles.uploadBtn} onPress={handleCamera}>
                  <Text style={styles.uploadBtnIcon}>📷</Text>
                  <Text style={styles.uploadBtnText}>Take Photo</Text>
                </TouchableOpacity>
                <View style={styles.uploadBtnDivider} />
                <TouchableOpacity style={styles.uploadBtn} onPress={handleLibrary}>
                  <Text style={styles.uploadBtnIcon}>🖼️</Text>
                  <Text style={styles.uploadBtnText}>Upload</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Red error banner — shown when the API call throws an error */}
        {analysisError && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorBannerIcon}>⚠️</Text>
            <Text style={styles.errorBannerText}>{analysisError}</Text>
          </View>
        )}

        {/* Full AI analysis card — shown after a successful analyze call */}
        {analysisResult && (
          <>
            <MathAnalysisResult result={analysisResult} onDismiss={handleClear} />
            {/* Save button: prompts for sign-in if guest, otherwise saves directly */}
            <TouchableOpacity
              style={[styles.saveBtn, saving && styles.saveBtnLoading]}
              onPress={session ? handleSave : showAuth} // guests see the auth modal instead
              disabled={saving}
            >
              {saving ? <ActivityIndicator color={colors.white} size="small" /> : <Text style={styles.saveBtnIcon}>★</Text>}
              <Text style={styles.saveBtnText}>{saving ? 'Saving…' : session ? 'Save to My Problems' : 'Sign In to Save'}</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Recently Saved list — only visible when logged in and no new result is on screen */}
        {session && recentSaved.length > 0 && !analysisResult && (
          <>
            <Text style={styles.sectionTitle}>Recently Saved</Text>
            {recentSaved.map((item) => {
              const firstProblem = item.analysis?.problems?.[0]; // peek at the first problem
              return (
                <View key={item.id} style={styles.recentCard}>
                  <Image source={{ uri: item.imageUri }} style={styles.recentThumb} resizeMode="cover" />
                  <View style={styles.recentInfo}>
                    {/* Show topic if available, fall back to summary or a placeholder */}
                    <Text style={styles.recentTopic}>{firstProblem?.topic ?? 'Math Problem'}</Text>
                    <Text style={styles.recentProblem} numberOfLines={2}>{firstProblem?.problem ?? item.analysis?.summary ?? '—'}</Text>
                    <Text style={styles.recentDate}>{formatDate(item.savedAt)}</Text>
                  </View>
                </View>
              );
            })}
          </>
        )}

        {/* Empty state — shown on first launch before any scan has been done */}
        {savedCount === 0 && !photo && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📸</Text>
            <Text style={styles.emptyTitle}>No problems scanned yet</Text>
            <Text style={styles.emptySubtitle}>Take a photo or upload an image of a math problem to get started</Text>
          </View>
        )}

        <View style={{ height: 32 }} /> {/* bottom spacing so content isn't flush with the tab bar */}
      </ScrollView>
    </SafeAreaView>
  );
}

// makeStyles takes the current palette so colors change with dark mode
const makeStyles = (colors) => StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, paddingHorizontal: 20 },

  // Header row with greeting text and saved-count badge
  header:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, marginBottom: 20 },
  greeting:        { fontSize: 14, color: colors.textSecondary, fontWeight: '500' },
  name:            { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 2 },
  savedCountBadge: { backgroundColor: colors.primary + '18', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: colors.primary + '30' },
  savedCountNum:   { fontSize: 22, fontWeight: '800', color: colors.primary },
  savedCountLabel: { fontSize: 10, color: colors.primary, fontWeight: '600' },

  // Card that contains the upload/preview area
  uploadWidget:   { backgroundColor: colors.surface, borderRadius: 20, padding: 18, marginBottom: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  uploadHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  uploadTitle:    { fontSize: 16, fontWeight: '700', color: colors.text },
  uploadSubtitle: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  clearBtn:       { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 1.5, borderColor: colors.danger },
  clearBtnText:   { fontSize: 12, fontWeight: '600', color: colors.danger },

  // Dashed placeholder before a photo is chosen
  uploadArea:        { borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed', borderRadius: 14, paddingVertical: 28, alignItems: 'center' },
  uploadIcon:        { fontSize: 36, marginBottom: 10 },
  uploadPrompt:      { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 4 },
  uploadHint:        { fontSize: 12, color: colors.textMuted, marginBottom: 18 },
  uploadButtons:     { flexDirection: 'row', backgroundColor: colors.surfaceAlt, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  uploadBtn:         { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 11, gap: 6 },
  uploadBtnDivider:  { width: 1, backgroundColor: colors.border },
  uploadBtnIcon:     { fontSize: 16 },
  uploadBtnText:     { fontSize: 13, fontWeight: '600', color: colors.text },

  // Image preview container with action row below
  previewContainer:  { borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  previewImage:      { width: '100%', height: 200 },
  previewOverlay:    { position: 'absolute', top: 10, right: 10 }, // "Photo ready" badge overlays the image
  previewBadge:      { backgroundColor: colors.success, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  previewBadgeText:  { fontSize: 11, fontWeight: '700', color: colors.white },
  previewActions:    { flexDirection: 'row', backgroundColor: colors.surfaceAlt, borderTopWidth: 1, borderTopColor: colors.border },
  previewActionBtn:  { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, gap: 5 },
  analyzeBtn:        { borderLeftWidth: 1, borderLeftColor: colors.border, backgroundColor: colors.primaryLight + '15' }, // slightly tinted to distinguish
  analyzeBtnLoading: { opacity: 0.7 },
  previewActionIcon: { fontSize: 15 },
  previewActionText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },

  // Red banner shown when the API call fails
  errorBanner:     { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.errorBg, borderRadius: 12, padding: 14, marginBottom: 16, gap: 8, borderLeftWidth: 3, borderLeftColor: colors.danger },
  errorBannerIcon: { fontSize: 15 },
  errorBannerText: { flex: 1, fontSize: 13, color: colors.errorFg, lineHeight: 19, fontWeight: '500' },

  // Green save button below the analysis result
  saveBtn:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.success, borderRadius: 16, padding: 16, marginTop: 4, marginBottom: 24, gap: 8, shadowColor: colors.success, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  saveBtnLoading: { opacity: 0.75 },
  saveBtnIcon:    { fontSize: 18, color: colors.white },
  saveBtnText:    { fontSize: 15, fontWeight: '700', color: colors.white },

  // "Recently Saved" section header and item cards
  sectionTitle:  { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12, marginTop: 4 },
  recentCard:    { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 14, overflow: 'hidden', marginBottom: 10, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  recentThumb:   { width: 80, height: 80 },
  recentInfo:    { flex: 1, padding: 12, justifyContent: 'center' },
  recentTopic:   { fontSize: 11, fontWeight: '700', color: colors.primary, marginBottom: 3 },
  recentProblem: { fontSize: 13, fontWeight: '500', color: colors.text, marginBottom: 4, lineHeight: 18 },
  recentDate:    { fontSize: 11, color: colors.textMuted },

  // Empty state shown on first launch before any photo is taken
  emptyState:    { alignItems: 'center', paddingVertical: 40 },
  emptyIcon:     { fontSize: 48, marginBottom: 14 },
  emptyTitle:    { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: 8 },
  emptySubtitle: { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 20, paddingHorizontal: 20 },
});
