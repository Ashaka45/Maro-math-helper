// SavedScreen.js
// Shows all problems the logged-in user has saved from the Dashboard.
// Guests see an auth gate instead of the list.
// Supports search, topic filtering, accordion expansion, and individual/bulk deletion.

import React, { useState, useCallback, useContext, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native'; // re-fetches data every time this tab is opened
import { useTheme } from '../theme/ThemeContext';
import DifficultyBadge from '../components/DifficultyBadge';
import MathAnalysisResult from '../components/MathAnalysisResult';
import { getSavedProblems, deleteSavedProblem, clearAllSaved } from '../services/storage';
import { AuthContext } from '../../App'; // provides session and showAuth()

export default function SavedScreen() {
  const { session, showAuth } = useContext(AuthContext); // session is null when not logged in
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]); // rebuild styles when theme changes

  const [items, setItems]               = useState([]);   // full list of saved items from storage
  const [loading, setLoading]           = useState(true); // spinner shown while storage is being read
  const [searchQuery, setSearchQuery]   = useState('');   // current text in the search bar
  const [activeFilter, setActiveFilter] = useState('All'); // currently selected topic filter chip
  const [expandedId, setExpandedId]     = useState(null); // ID of the currently expanded card (null = none)

  // Every time this tab comes into focus, reload the list (catches items saved from Dashboard)
  useFocusEffect(
    useCallback(() => {
      if (session) loadItems(); // skip if not logged in — guest sees the auth gate
    }, [session])
  );

  // Reads all saved items from AsyncStorage and puts them in state
  const loadItems = async () => {
    setLoading(true);
    const data = await getSavedProblems();
    setItems(data);
    setLoading(false);
  };

  // Derives the list of unique topics from the saved items to populate the filter chips
  // 'All' is always first, followed by deduplicated topic names
  const allTopics = ['All', ...new Set(
    items.flatMap((item) => (item.analysis?.problems ?? []).map((p) => p.topic).filter(Boolean))
  )];

  // Applies both search query and topic filter to produce the visible subset of items
  const filtered = items.filter((item) => {
    const problems = item.analysis?.problems ?? [];
    // Check if any problem in this item matches the active topic filter
    const matchesTopic = activeFilter === 'All' || problems.some((p) => p.topic === activeFilter);
    const q = searchQuery.toLowerCase();
    // Check if any problem matches the search term (problem text, topic name, or answer)
    const matchesSearch = q === '' || problems.some((p) =>
      p.problem?.toLowerCase().includes(q) || p.topic?.toLowerCase().includes(q) || p.answer?.toLowerCase().includes(q)
    ) || (item.analysis?.summary ?? '').toLowerCase().includes(q); // also search the summary
    return matchesTopic && matchesSearch;
  });

  // Shows a confirmation dialog before deleting a single saved item
  const handleDelete = (id) => {
    Alert.alert('Delete Problem', 'Remove this from your saved problems?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await deleteSavedProblem(id); // remove from storage
        await loadItems();            // refresh the list
        if (expandedId === id) setExpandedId(null); // collapse if the deleted item was open
      }},
    ]);
  };

  // Shows a confirmation dialog before wiping the entire saved list
  const handleClearAll = () => {
    Alert.alert('Clear All', 'Delete all saved problems? This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear All', style: 'destructive', onPress: async () => {
        await clearAllSaved(); // remove everything
        await loadItems();     // refresh to show empty state
        setExpandedId(null);
      }},
    ]);
  };

  // Formats an ISO date string to "Jan 1, 2025" for display on each card
  const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  // Auth gate — shown to users who are not logged in instead of the saved list
  if (!session) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.title}>Saved Problems</Text>
        </View>
        <View style={styles.authGate}>
          <Text style={styles.authGateIcon}>🔒</Text>
          <Text style={styles.authGateTitle}>Sign in to view your history</Text>
          <Text style={styles.authGateSubtitle}>
            Create a free account to save and revisit your scanned math problems.
          </Text>
          {/* Opens the auth modal so the user can sign in without leaving this screen */}
          <TouchableOpacity style={styles.authGateBtn} onPress={showAuth}>
            <Text style={styles.authGateBtnText}>Sign In / Create Account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Loading spinner shown while reading from AsyncStorage
  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header with title, item count, and "Clear All" button */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Saved Problems</Text>
          <Text style={styles.subtitle}>{items.length} problem{items.length !== 1 ? 's' : ''} saved</Text>
        </View>
        {/* Clear All button only visible when there's at least one saved item */}
        {items.length > 0 && (
          <TouchableOpacity onPress={handleClearAll} style={styles.clearAllBtn}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Search bar and topic filter chips — only shown when there are saved items */}
      {items.length > 0 && (
        <>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search problems, topics, answers…"
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery} // updates filtered list on every keystroke
            />
            {/* × button to clear the search query instantly */}
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Text style={styles.searchClear}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Horizontal scrollable topic filter chips — only shown if more than one topic exists */}
          {allTopics.length > 1 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
              {allTopics.map((f) => (
                <TouchableOpacity key={f} onPress={() => setActiveFilter(f)} style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}>
                  <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </>
      )}

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Empty state when user is logged in but hasn't saved anything yet */}
        {items.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⭐</Text>
            <Text style={styles.emptyTitle}>Nothing saved yet</Text>
            <Text style={styles.emptySubtitle}>
              Scan a math problem on the Dashboard and tap{' '}
              <Text style={{ fontWeight: '700', color: colors.success }}>"Save to My Problems"</Text>{' '}
              to save it here.
            </Text>
          </View>
        )}

        {/* "No matches" state when the search/filter combination returns nothing */}
        {items.length > 0 && filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No matches found</Text>
            <Text style={styles.emptySubtitle}>Try a different search term or filter.</Text>
          </View>
        )}

        {/* Saved problem cards — tapping the header toggles the full analysis inline */}
        {filtered.map((item) => {
          const problems  = item.analysis?.problems ?? [];
          const isExpanded = expandedId === item.id; // whether this card's details are open
          return (
            <View key={item.id} style={styles.card}>
              {/* Tappable header row: thumbnail, topic/problem preview, delete button, expand arrow */}
              <TouchableOpacity style={styles.cardHeader} onPress={() => setExpandedId(isExpanded ? null : item.id)} activeOpacity={0.8}>
                <Image source={{ uri: item.imageUri }} style={styles.thumb} resizeMode="cover" />
                <View style={styles.cardMeta}>
                  <View style={styles.cardMetaTop}>
                    {/* Topic pill shown if available */}
                    {problems[0]?.topic ? <View style={styles.topicTag}><Text style={styles.topicTagText}>{problems[0].topic}</Text></View> : null}
                    {/* "+N more" badge when there are multiple problems in one scan */}
                    {problems.length > 1 && <View style={styles.countBadge}><Text style={styles.countBadgeText}>+{problems.length - 1} more</Text></View>}
                  </View>
                  {/* Problem text preview — truncated to 2 lines */}
                  <Text style={styles.cardProblem} numberOfLines={2}>{problems[0]?.problem ?? item.analysis?.summary ?? '—'}</Text>
                  <View style={styles.cardMetaBottom}>
                    <Text style={styles.cardDate}>{formatDate(item.savedAt)}</Text>
                    {problems[0]?.difficulty && <DifficultyBadge difficulty={problems[0].difficulty} />}
                  </View>
                </View>
                {/* Right-side actions: trash icon and expand arrow */}
                <View style={styles.cardActions}>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                    <Text style={styles.deleteBtnText}>🗑</Text>
                  </TouchableOpacity>
                  <Text style={styles.expandArrow}>{isExpanded ? '▲' : '▼'}</Text>
                </View>
              </TouchableOpacity>

              {/* Compact answer preview shown below the header when card is collapsed */}
              {!isExpanded && problems[0]?.answer && (
                <View style={styles.answerPreview}>
                  <Text style={styles.answerPreviewLabel}>Answer: </Text>
                  <Text style={styles.answerPreviewText} numberOfLines={1}>{problems[0].answer}</Text>
                </View>
              )}

              {/* Full analysis component — only rendered when this card is expanded */}
              {isExpanded && (
                <View style={styles.expandedContent}>
                  <View style={styles.expandedDivider} />
                  {/* onDismiss collapses the card back when the user taps "Try Another Image" */}
                  <MathAnalysisResult result={item.analysis} onDismiss={() => setExpandedId(null)} />
                </View>
              )}
            </View>
          );
        })}

        <View style={{ height: 32 }} /> {/* bottom padding so last card isn't flush with the tab bar */}
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe:             { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' }, // centered spinner

  // Header with title and "Clear All" button
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 20, paddingTop: 20, marginBottom: 16 },
  title:        { fontSize: 26, fontWeight: '800', color: colors.text },
  subtitle:     { fontSize: 13, color: colors.textMuted, marginTop: 3 },
  clearAllBtn:  { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5, borderColor: colors.danger },
  clearAllText: { fontSize: 12, fontWeight: '600', color: colors.danger },

  // Centered auth gate shown to guests
  authGate:         { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  authGateIcon:     { fontSize: 52, marginBottom: 16 },
  authGateTitle:    { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 10, textAlign: 'center' },
  authGateSubtitle: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 21, marginBottom: 28 },
  authGateBtn:      { backgroundColor: colors.primary, borderRadius: 16, paddingVertical: 15, paddingHorizontal: 32, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  authGateBtnText:  { color: colors.white, fontSize: 15, fontWeight: '700' },

  // Search input row
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 14, marginHorizontal: 20, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 12, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  searchIcon:      { fontSize: 16, marginRight: 10 },
  searchInput:     { flex: 1, fontSize: 14, color: colors.text },
  searchClear:     { fontSize: 14, color: colors.textMuted, paddingLeft: 8 },

  // Horizontal topic filter chips
  filterScroll:     { marginBottom: 14 },
  filterContent:    { paddingHorizontal: 20, gap: 8 },
  filterChip:       { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText:       { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  filterTextActive: { color: colors.white },

  scroll: { flex: 1, paddingHorizontal: 20 },

  // Centered empty / no-results states
  emptyState:    { alignItems: 'center', paddingTop: 60, paddingHorizontal: 24 },
  emptyIcon:     { fontSize: 52, marginBottom: 16 },
  emptyTitle:    { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 10 },
  emptySubtitle: { fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 21 },

  // Each saved problem card
  card:           { backgroundColor: colors.surface, borderRadius: 18, marginBottom: 14, overflow: 'hidden', shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  cardHeader:     { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  thumb:          { width: 70, height: 70, borderRadius: 10, backgroundColor: colors.border }, // rounded square thumbnail
  cardMeta:       { flex: 1 },
  cardMetaTop:    { flexDirection: 'row', gap: 6, marginBottom: 5 },
  topicTag:       { backgroundColor: colors.primary + '18', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  topicTagText:   { fontSize: 11, fontWeight: '700', color: colors.primary },
  countBadge:     { backgroundColor: colors.secondary + '18', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  countBadgeText: { fontSize: 11, fontWeight: '600', color: colors.secondary },
  cardProblem:    { fontSize: 13, fontWeight: '600', color: colors.text, lineHeight: 18, marginBottom: 6 },
  cardMetaBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardDate:       { fontSize: 11, color: colors.textMuted },
  cardActions:    { alignItems: 'center', gap: 10 },
  deleteBtn:      { padding: 4 },
  deleteBtnText:  { fontSize: 17 },
  expandArrow:    { fontSize: 11, color: colors.textMuted },

  // Compact answer line shown in collapsed state
  answerPreview:      { flexDirection: 'row', paddingHorizontal: 14, paddingBottom: 12 },
  answerPreviewLabel: { fontSize: 12, fontWeight: '700', color: colors.textMuted },
  answerPreviewText:  { fontSize: 12, fontWeight: '600', color: colors.primary, flex: 1 },

  // Wrapper for the full analysis component when a card is expanded
  expandedContent:  { paddingHorizontal: 14, paddingBottom: 14 },
  expandedDivider:  { height: 1, backgroundColor: colors.border, marginBottom: 14 }, // separator line
});
