// MathAnalysisResult.js
// Renders the full AI analysis returned from analyzeMathImage().
// Shows a summary banner, then one card per problem with answer, collapsible steps, key concepts, and a tip.

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext'; // provides current color palette
import DifficultyBadge from './DifficultyBadge';  // colored Easy/Medium/Hard pill

export default function MathAnalysisResult({ result, onDismiss }) {
  const { colors } = useTheme();                               // read theme colors
  const styles = useMemo(() => makeStyles(colors), [colors]);  // rebuild styles only when theme changes
  const [expandedSteps, setExpandedSteps] = useState({});      // tracks which problems have their steps open

  // Toggle the expanded/collapsed state for the steps section of a specific problem (by index)
  const toggleSteps = (idx) => {
    setExpandedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // If the API returned an error or found no problems, show a friendly "nothing found" card
  if (result.error || result.problems.length === 0) {
    return (
      <View style={styles.errorCard}>
        <Text style={styles.errorIcon}>🔍</Text>
        <Text style={styles.errorTitle}>No Math Problem Detected</Text>
        <Text style={styles.errorBody}>{result.summary}</Text>
        {/* Button lets the user go back and try scanning a different image */}
        <TouchableOpacity style={styles.dismissBtn} onPress={onDismiss}>
          <Text style={styles.dismissBtnText}>Try Another Image</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Green summary banner at the top — gives a one-sentence overview of what was found */}
      <View style={styles.summaryBanner}>
        <Text style={styles.summaryIcon}>✅</Text>
        <Text style={styles.summaryText}>{result.summary}</Text>
      </View>

      {/* Render one card for each problem the AI found in the image */}
      {result.problems.map((problem, idx) => (
        <View key={idx} style={styles.problemBlock}>

          {/* Card header: numbered badge, topic tag, and difficulty pill */}
          <View style={styles.problemHeader}>
            <View style={styles.problemHeaderLeft}>
              {/* Circular badge showing the problem number (e.g. #1, #2) */}
              <View style={[styles.problemNumBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.problemNumText}>#{idx + 1}</Text>
              </View>
              {/* Lozenge tag showing the math topic (e.g. Algebra, Calculus) */}
              <View style={[styles.topicTag, { backgroundColor: colors.primaryLight + '22' }]}>
                <Text style={[styles.topicTagText, { color: colors.primary }]}>{problem.topic}</Text>
              </View>
            </View>
            <DifficultyBadge difficulty={problem.difficulty} /> {/* Easy/Medium/Hard pill */}
          </View>

          {/* Grey box showing the problem text exactly as read from the image */}
          <View style={styles.problemStatement}>
            <Text style={styles.problemLabel}>PROBLEM</Text>
            <Text style={styles.problemText}>{problem.problem}</Text>
          </View>

          {/* Prominent primary-colored card showing the final answer */}
          <View style={styles.answerCard}>
            <View style={styles.answerLeft}>
              <Text style={styles.answerLabel}>ANSWER</Text>
              <Text style={styles.answerText}>{problem.answer}</Text>
            </View>
            <View style={styles.answerIcon}>
              <Text style={styles.answerIconText}>✓</Text> {/* checkmark to signal correctness */}
            </View>
          </View>

          {/* Tappable row that collapses/expands the step-by-step breakdown */}
          <TouchableOpacity style={styles.stepsToggle} onPress={() => toggleSteps(idx)}>
            <Text style={styles.stepsToggleText}>
              📋 Step-by-Step Breakdown ({problem.steps.length} steps)
            </Text>
            {/* Arrow rotates visually between up/down to indicate open/closed state */}
            <Text style={styles.stepsToggleArrow}>{expandedSteps[idx] ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {/* Steps list — only rendered when this problem's steps are expanded */}
          {expandedSteps[idx] && (
            <View style={styles.stepsContainer}>
              {problem.steps.map((s) => (
                // Each step card has a left border in the primary color for visual hierarchy
                <View key={s.step} style={styles.stepCard}>
                  <View style={styles.stepHeader}>
                    {/* Circular step number bubble */}
                    <View style={[styles.stepNum, { backgroundColor: colors.primary + '18' }]}>
                      <Text style={[styles.stepNumText, { color: colors.primary }]}>{s.step}</Text>
                    </View>
                    <Text style={styles.stepTitle}>{s.title}</Text>
                  </View>
                  {/* Dark code-style box for the mathematical expression, if the model provided one */}
                  {s.math ? (
                    <View style={styles.mathBox}>
                      <Text style={styles.mathText}>{s.math}</Text>
                    </View>
                  ) : null}
                  <Text style={styles.stepExplanation}>{s.explanation}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Key Concepts chips — only shown when the model returned at least one concept */}
          {problem.keyConcepts?.length > 0 && (
            <View style={styles.conceptsSection}>
              <Text style={styles.conceptsLabel}>Key Concepts</Text>
              <View style={styles.conceptsRow}>
                {problem.keyConcepts.map((c, i) => (
                  <View key={i} style={styles.conceptChip}>
                    <Text style={styles.conceptChipText}>{c}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Amber tip card — shown only when the model included a helpful tip for this problem */}
          {problem.tips ? (
            <View style={styles.tipCard}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>{problem.tips}</Text>
            </View>
          ) : null}

        </View>
      ))}
    </View>
  );
}

// makeStyles receives the current color palette so all colors react to theme changes
const makeStyles = (colors) => StyleSheet.create({
  container: { marginTop: 4 }, // small top gap between this component and whatever is above it

  // Shown when no math problems were detected in the image
  errorCard: {
    backgroundColor: colors.surface,
    borderRadius:    16,
    padding:         24,
    alignItems:      'center',
    marginTop:       8,
  },
  errorIcon:  { fontSize: 40, marginBottom: 12 },
  errorTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 8 },
  errorBody:  { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 20 },

  // Green success banner at the top summarizing the overall scan result
  summaryBanner: {
    flexDirection:  'row',
    alignItems:     'flex-start',
    backgroundColor: colors.successBg, // from theme — green in light, dark-green in dark mode
    borderRadius:   12,
    padding:        12,
    marginBottom:   16,
    gap:            8,
  },
  summaryIcon: { fontSize: 16 },
  summaryText: { flex: 1, fontSize: 13, color: colors.successFg, fontWeight: '500', lineHeight: 19 },

  // White/surface card that wraps all content for one problem
  problemBlock: {
    backgroundColor: colors.surface,
    borderRadius:    18,
    padding:         18,
    marginBottom:    16,
    shadowColor:     colors.cardShadow,
    shadowOffset:    { width: 0, height: 2 },
    shadowOpacity:   1,
    shadowRadius:    8,
    elevation:       3,
  },
  problemHeader:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  problemHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  problemNumBadge:   { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  problemNumText:    { fontSize: 12, fontWeight: '800', color: colors.white },
  topicTag:          { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  topicTagText:      { fontSize: 12, fontWeight: '700' },

  // Slightly darker background box showing the exact problem statement
  problemStatement: { backgroundColor: colors.surfaceAlt, borderRadius: 10, padding: 14, marginBottom: 14 },
  problemLabel:     { fontSize: 10, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, marginBottom: 6 },
  problemText:      { fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 22 },

  // Primary-colored card that stands out to highlight the final answer
  answerCard:  { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: 12, padding: 16, marginBottom: 14 },
  answerLeft:  { flex: 1 },
  answerLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.7)', letterSpacing: 1.2, marginBottom: 4 },
  answerText:  { fontSize: 20, fontWeight: '800', color: colors.white },
  answerIcon:  { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  answerIconText: { fontSize: 18, color: colors.white, fontWeight: '800' },

  // Toggle row that the user taps to show/hide the step list
  stepsToggle:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.surfaceAlt, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 4 },
  stepsToggleText:  { fontSize: 13, fontWeight: '600', color: colors.text },
  stepsToggleArrow: { fontSize: 12, color: colors.textMuted },

  stepsContainer:  { marginTop: 8, gap: 10 },
  stepCard:        { borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: 14, paddingVertical: 4 }, // left accent stripe per step
  stepHeader:      { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  stepNum:         { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  stepNumText:     { fontSize: 12, fontWeight: '800' },
  stepTitle:       { fontSize: 14, fontWeight: '700', color: colors.text, flex: 1 },
  mathBox:         { backgroundColor: '#1E1B4B', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 8 }, // fixed dark bg for monospace math expression
  mathText:        { fontSize: 14, fontWeight: '600', color: '#A5B4FC', fontFamily: 'monospace' }, // light indigo on dark bg for code-like readability
  stepExplanation: { fontSize: 13, color: colors.textSecondary, lineHeight: 20, marginBottom: 4 },

  conceptsSection: { marginTop: 14 },
  conceptsLabel:   { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 },
  conceptsRow:     { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  conceptChip:     { backgroundColor: colors.secondary + '18', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  conceptChipText: { fontSize: 12, fontWeight: '600', color: colors.secondary },

  // Amber tip card at the bottom of each problem card
  tipCard: {
    flexDirection:   'row',
    alignItems:      'flex-start',
    backgroundColor: colors.warningBg, // amber in light mode, dark-amber in dark mode
    borderRadius:    10,
    padding:         12,
    marginTop:       12,
    gap:             8,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,    // bright accent stripe for visual emphasis
  },
  tipIcon: { fontSize: 15 },
  tipText: { flex: 1, fontSize: 12, color: colors.warningFg, lineHeight: 19 },

  // "Try Another Image" button shown on the error card
  dismissBtn: {
    backgroundColor: colors.surfaceAlt,
    borderRadius:    14,
    padding:         15,
    alignItems:      'center',
    marginTop:       4,
    marginBottom:    8,
    borderWidth:     1.5,
    borderColor:     colors.border,
  },
  dismissBtnText: { fontSize: 14, fontWeight: '700', color: colors.primary },
});
