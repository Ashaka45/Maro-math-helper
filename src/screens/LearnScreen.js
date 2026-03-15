// LearnScreen.js
// Three-level drill-down: Browse courses → Course detail (topics & lessons) → Lesson reader.
// All sub-components are theme-aware via useTheme(); styles are recomputed when dark mode toggles.

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { courses } from '../data/courses'; // static array of all course definitions

const LEVELS = ['All', 'Middle School', 'High School', 'College', 'Advanced']; // filter options

// Per-level badge colors — light bg/text and dark bg/text variants so badges look right in both themes
const LEVEL_COLORS = {
  'Middle School': { lightBg: '#DCFCE7', lightText: '#16A34A', darkBg: '#052E16', darkText: '#4ADE80' }, // green
  'High School':   { lightBg: '#DBEAFE', lightText: '#1D4ED8', darkBg: '#0C1A3B', darkText: '#60A5FA' }, // blue
  'College':       { lightBg: '#FEF3C7', lightText: '#D97706', darkBg: '#1C0A00', darkText: '#FDE68A' }, // amber
  'Advanced':      { lightBg: '#F3E8FF', lightText: '#7C3AED', darkBg: '#1C1033', darkText: '#C084FC' }, // purple
};

// Helper: counts the total number of lessons across all topics in a course
function totalLessons(course) {
  return course.topics.reduce((s, t) => s + t.lessons.length, 0);
}

// ─── LevelBadge ──────────────────────────────────────────────────────────────
// Colored pill showing the course's difficulty level (Middle School / High School / etc.)
function LevelBadge({ level, small }) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  // Fall back to neutral colors for any unrecognized level string
  const cfg  = LEVEL_COLORS[level] || { lightBg: colors.border, lightText: colors.textMuted, darkBg: colors.surfaceAlt, darkText: colors.textMuted };
  const bg   = isDark ? cfg.darkBg   : cfg.lightBg;   // choose bg based on theme
  const text = isDark ? cfg.darkText : cfg.lightText;  // choose text color based on theme
  return (
    <View style={[styles.levelBadge, { backgroundColor: bg }, small && styles.levelBadgeSmall]}>
      <Text style={[styles.levelBadgeText, { color: text }, small && styles.levelBadgeTextSmall]}>
        {level}
      </Text>
    </View>
  );
}

// ─── FormulaBox ───────────────────────────────────────────────────────────────
// Renders one formula entry: a label, a dark monospace code box, and an optional note.
function FormulaBox({ item }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={styles.formulaBox}>
      <Text style={styles.formulaLabel}>{item.label}</Text>
      {/* Dark background code box for the formula expression */}
      <View style={styles.formulaCode}>
        <Text style={styles.formulaText}>{item.formula}</Text>
      </View>
      {/* Optional clarification note below the formula */}
      {item.note ? <Text style={styles.formulaNote}>{item.note}</Text> : null}
    </View>
  );
}

// ─── VIEW 3: Lesson Reader ───────────────────────────────────────────────────
// Full lesson page: coloured header, introduction, key formulas, worked example, concepts, tip.

function LessonView({ lesson, course, onBack }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Back link returns to the Course detail view */}
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← {course.title}</Text>
        </TouchableOpacity>

        {/* Coloured header bar using the course's accent color */}
        <View style={[styles.lessonHeader, { backgroundColor: course.color }]}>
          <View style={styles.lessonHeaderTop}>
            <LevelBadge level={course.level} small />
            {/* Duration pill in the top-right of the header */}
            <View style={styles.durationPill}>
              <Text style={styles.durationText}>⏱ {lesson.duration}</Text>
            </View>
          </View>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.lessonCourse}>{course.title}</Text>
        </View>

        {/* Introduction — white card with a coloured left border for visual anchoring */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionHeading}>Introduction</Text>
          <View style={styles.introCard}>
            <Text style={styles.introText}>{lesson.content.intro}</Text>
          </View>
        </View>

        {/* Key Formulas section — only shown when the lesson has at least one formula */}
        {lesson.content.formulas.length > 0 && (
          <View style={styles.contentSection}>
            <Text style={styles.sectionHeading}>Key Formulas</Text>
            {lesson.content.formulas.map((f, i) => (
              <FormulaBox key={i} item={f} />
            ))}
          </View>
        )}

        {/* Worked example: problem statement, numbered steps, and green answer banner */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionHeading}>Worked Example</Text>
          <View style={styles.exampleCard}>
            <View style={styles.exampleProblemRow}>
              <Text style={styles.exampleProblemIcon}>❓</Text>
              <Text style={styles.exampleProblem}>{lesson.content.example.problem}</Text>
            </View>
            <View style={styles.stepsContainer}>
              {lesson.content.example.steps.map((s) => (
                // Each step: circular number badge + action title + math expression + explanation
                <View key={s.step} style={styles.stepRow}>
                  <View style={[styles.stepNumCircle, { backgroundColor: course.color + '22' }]}>
                    <Text style={[styles.stepNumText, { color: course.color }]}>{s.step}</Text>
                  </View>
                  <View style={styles.stepBody}>
                    <Text style={styles.stepAction}>{s.action}</Text>
                    {/* Dark code-style box for the mathematical expression */}
                    <View style={styles.stepMathBox}>
                      <Text style={styles.stepMath}>{s.math}</Text>
                    </View>
                    <Text style={styles.stepExplanation}>{s.explanation}</Text>
                  </View>
                </View>
              ))}
            </View>
            {/* Green answer banner uses the successBg/Fg semantic tokens */}
            <View style={styles.answerBanner}>
              <Text style={styles.answerBannerLabel}>ANSWER</Text>
              <Text style={styles.answerBannerText}>{lesson.content.example.answer}</Text>
            </View>
          </View>
        </View>

        {/* Bullet list of key concepts the student should remember */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionHeading}>Key Concepts</Text>
          <View style={styles.conceptsCard}>
            {lesson.content.concepts.map((c, i) => (
              <View key={i} style={styles.conceptRow}>
                {/* Colored dot using the course's accent color as a bullet */}
                <View style={[styles.conceptDot, { backgroundColor: course.color }]} />
                <Text style={styles.conceptText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Amber tip card at the bottom — uses warningBg/Fg for theme-aware contrast */}
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipBody}>
            <Text style={styles.tipLabel}>Pro Tip</Text>
            <Text style={styles.tipText}>{lesson.content.tip}</Text>
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── VIEW 2: Course Detail ───────────────────────────────────────────────────
// Shows the course hero card and an accordion list of topics, each containing lesson rows.

function CourseView({ course, onBack, onSelectLesson }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  // Starts with the first topic expanded; each topic can be independently toggled
  const [openTopics, setOpenTopics] = useState({ [course.topics[0]?.id]: true });
  const lessonCount = totalLessons(course); // total across all topics for the hero stats

  // Toggles a specific topic's accordion open/closed
  const toggleTopic = (id) =>
    setOpenTopics((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← Back to Courses</Text>
        </TouchableOpacity>

        {/* Coloured hero card with icon, title, description, level badge, and topic/lesson counts */}
        <View style={[styles.courseHero, { backgroundColor: course.color }]}>
          <Text style={styles.courseHeroIcon}>{course.icon}</Text>
          <Text style={styles.courseHeroTitle}>{course.title}</Text>
          <Text style={styles.courseHeroDesc}>{course.description}</Text>
          <LevelBadge level={course.level} small />
          <View style={styles.courseHeroStats}>
            <View style={styles.courseHeroStat}>
              <Text style={styles.courseHeroStatNum}>{course.topics.length}</Text>
              <Text style={styles.courseHeroStatLabel}>Topics</Text>
            </View>
            <View style={styles.courseHeroStatDivider} />
            <View style={styles.courseHeroStat}>
              <Text style={styles.courseHeroStatNum}>{lessonCount}</Text>
              <Text style={styles.courseHeroStatLabel}>Lessons</Text>
            </View>
          </View>
        </View>

        <Text style={styles.topicsHeading}>Topics & Lessons</Text>

        {/* One accordion block per topic */}
        {course.topics.map((topic) => {
          const open = !!openTopics[topic.id]; // whether this topic is currently expanded
          return (
            <View key={topic.id} style={styles.topicBlock}>
              {/* Tappable header row with a colored accent stripe, title, lesson count, and arrow */}
              <TouchableOpacity style={styles.topicHeader} onPress={() => toggleTopic(topic.id)} activeOpacity={0.8}>
                <View style={[styles.topicAccent, { backgroundColor: course.color }]} /> {/* left color stripe */}
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicCount}>{topic.lessons.length} lessons</Text>
                <Text style={styles.topicArrow}>{open ? '▲' : '▼'}</Text>
              </TouchableOpacity>

              {/* Lesson rows — only rendered when this topic is open */}
              {open && (
                <View style={styles.lessonList}>
                  {topic.lessons.map((lesson, idx) => (
                    <TouchableOpacity
                      key={lesson.id}
                      // Bottom border between lessons (except the last one in the list)
                      style={[styles.lessonRow, idx < topic.lessons.length - 1 && styles.lessonRowBorder]}
                      onPress={() => onSelectLesson(lesson)} // navigate to the lesson reader
                    >
                      {/* Numbered circle using the course color at low opacity */}
                      <View style={[styles.lessonIndex, { backgroundColor: course.color + '18' }]}>
                        <Text style={[styles.lessonIndexText, { color: course.color }]}>{idx + 1}</Text>
                      </View>
                      <Text style={styles.lessonRowTitle}>{lesson.title}</Text>
                      <View style={styles.lessonMeta}>
                        <Text style={styles.lessonDuration}>{lesson.duration}</Text>
                        <Text style={[styles.startArrow, { color: course.color }]}>▶</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── VIEW 1: Course Browser ──────────────────────────────────────────────────
// Shows stats, level filter chips, and a grid of course cards.

function BrowseView({ onSelectCourse }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [activeLevel, setActiveLevel] = useState('All'); // currently selected level filter

  // Filter courses by the selected level (or show all)
  const filtered = useMemo(() => courses.filter(
    (c) => activeLevel === 'All' || c.level === activeLevel
  ), [activeLevel]);

  // Group the filtered courses by level — used to render section headers in "All" view
  const grouped = useMemo(() => {
    if (activeLevel !== 'All') return { [activeLevel]: filtered }; // single group when a level is selected
    const g = {};
    LEVELS.slice(1).forEach((level) => {            // skip 'All'
      const items = filtered.filter((c) => c.level === level);
      if (items.length > 0) g[level] = items;       // only include levels that have courses
    });
    return g;
  }, [activeLevel, filtered]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        <View style={styles.browseHeader}>
          <Text style={styles.browseTitle}>Learn</Text>
          <Text style={styles.browseSubtitle}>Master mathematics at your own pace</Text>
        </View>

        {/* Stats bar — total courses, topics, lessons, and levels at a glance */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{courses.length}</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            {/* Total topics summed across all courses */}
            <Text style={styles.statNum}>{courses.reduce((s, c) => s + c.topics.length, 0)}</Text>
            <Text style={styles.statLabel}>Topics</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            {/* Total lessons summed across all courses */}
            <Text style={styles.statNum}>{courses.reduce((s, c) => s + totalLessons(c), 0)}</Text>
            <Text style={styles.statLabel}>Lessons</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>4</Text> {/* fixed: Middle School, High School, College, Advanced */}
            <Text style={styles.statLabel}>Levels</Text>
          </View>
        </View>

        {/* Horizontally scrollable level filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
          {LEVELS.map((lv) => (
            <TouchableOpacity key={lv} style={[styles.filterChip, activeLevel === lv && styles.filterChipActive]} onPress={() => setActiveLevel(lv)}>
              <Text style={[styles.filterChipText, activeLevel === lv && styles.filterChipTextActive]}>{lv}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Render one group per level — with a level header badge in the "All" view */}
        {Object.entries(grouped).map(([level, items]) => (
          <View key={level}>
            {/* Level section header — only shown when browsing "All" levels */}
            {activeLevel === 'All' && (
              <View style={styles.levelGroupHeader}>
                <LevelBadge level={level} />
                <Text style={styles.levelGroupCount}>{items.length} courses</Text>
              </View>
            )}
            {/* Two-column grid of course cards */}
            <View style={styles.courseGrid}>
              {items.map((course) => (
                <TouchableOpacity key={course.id} style={styles.courseCard} onPress={() => onSelectCourse(course)} activeOpacity={0.85}>
                  {/* Icon circle using the course's accent color at low opacity */}
                  <View style={[styles.courseIconBg, { backgroundColor: course.color + '20' }]}>
                    <Text style={styles.courseIconText}>{course.icon}</Text>
                  </View>
                  <Text style={styles.courseCardTitle} numberOfLines={2}>{course.title}</Text>
                  <Text style={styles.courseCardDesc} numberOfLines={2}>{course.description}</Text>
                  <View style={styles.courseCardMeta}>
                    <Text style={styles.courseCardStat}>📚 {course.topics.length} topics</Text>
                    <Text style={styles.courseCardStat}>📝 {totalLessons(course)} lessons</Text>
                  </View>
                  {/* Colored footer bar acts as a visual CTA */}
                  <View style={[styles.courseCardFooter, { backgroundColor: course.color }]}>
                    <Text style={styles.courseCardFooterText}>Start Learning →</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Empty state — shown if the active level filter has no courses */}
        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyTitle}>No courses found</Text>
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Main Screen ─────────────────────────────────────────────────────────────
// Manages navigation between the three views: browse → course → lesson.

export default function LearnScreen() {
  const [view, setView]                 = useState('browse');  // 'browse' | 'course' | 'lesson'
  const [selectedCourse, setSelectedCourse] = useState(null);  // the course currently being viewed
  const [selectedLesson, setSelectedLesson] = useState(null);  // the lesson currently being read

  // Render the lesson reader when in lesson mode
  if (view === 'lesson' && selectedLesson && selectedCourse) {
    return <LessonView
      lesson={selectedLesson}
      course={selectedCourse}
      onBack={() => { setView('course'); setSelectedLesson(null); }} // go back to course detail
    />;
  }
  // Render the course detail when in course mode
  if (view === 'course' && selectedCourse) {
    return <CourseView
      course={selectedCourse}
      onBack={() => { setView('browse'); setSelectedCourse(null); }}    // go back to browse
      onSelectLesson={(lesson) => { setSelectedLesson(lesson); setView('lesson'); }} // drill into a lesson
    />;
  }
  // Default: show the course browser
  return <BrowseView onSelectCourse={(course) => { setSelectedCourse(course); setView('course'); }} />;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const makeStyles = (colors) => StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, paddingHorizontal: 20 },

  backBtn:     { paddingVertical: 16 },
  backBtnText: { color: colors.primary, fontSize: 15, fontWeight: '600' },

  // BrowseView header
  browseHeader:   { paddingTop: 20, marginBottom: 16 },
  browseTitle:    { fontSize: 28, fontWeight: '800', color: colors.text },
  browseSubtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },

  // Stats bar
  statsBar:    { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  statItem:    { flex: 1, alignItems: 'center' },
  statNum:     { fontSize: 22, fontWeight: '800', color: colors.primary },
  statLabel:   { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: colors.border },

  // Level filter chips (horizontal scroll)
  filterScroll:         { marginBottom: 20 },
  filterContent:        { gap: 8 },
  filterChip:           { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  filterChipActive:     { backgroundColor: colors.primary, borderColor: colors.primary },
  filterChipText:       { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  filterChipTextActive: { color: colors.white },

  // Level section header (used in "All" view)
  levelGroupHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, marginTop: 4 },
  levelGroupCount:  { fontSize: 12, color: colors.textMuted, fontWeight: '500' },

  // Two-column course card grid
  courseGrid:           { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 8 },
  courseCard:           { width: '47%', backgroundColor: colors.surface, borderRadius: 18, overflow: 'hidden', shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  courseIconBg:         { margin: 14, marginBottom: 8, width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  courseIconText:       { fontSize: 26 },
  courseCardTitle:      { fontSize: 14, fontWeight: '700', color: colors.text, paddingHorizontal: 14, marginBottom: 4 },
  courseCardDesc:       { fontSize: 11, color: colors.textMuted, paddingHorizontal: 14, lineHeight: 16, marginBottom: 8 },
  courseCardMeta:       { paddingHorizontal: 14, marginBottom: 12, gap: 3 },
  courseCardStat:       { fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
  courseCardFooter:     { paddingVertical: 10, alignItems: 'center' }, // colored bottom bar acting as a CTA
  courseCardFooterText: { fontSize: 12, fontWeight: '700', color: colors.white },

  // Level badge pill
  levelBadge:          { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start' },
  levelBadgeSmall:     { paddingHorizontal: 8, paddingVertical: 3 },
  levelBadgeText:      { fontSize: 12, fontWeight: '700' },
  levelBadgeTextSmall: { fontSize: 11 },

  // Browse empty state
  emptyState: { alignItems: 'center', paddingTop: 60 },
  emptyIcon:  { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: colors.text },

  // Course hero card (used in CourseView)
  courseHero:             { borderRadius: 20, padding: 24, marginBottom: 24, alignItems: 'flex-start' },
  courseHeroIcon:         { fontSize: 44, marginBottom: 10 },
  courseHeroTitle:        { fontSize: 24, fontWeight: '800', color: colors.white, marginBottom: 6 },
  courseHeroDesc:         { fontSize: 13, color: 'rgba(255,255,255,0.82)', marginBottom: 14, lineHeight: 20 },
  courseHeroStats:        { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  courseHeroStat:         { alignItems: 'center', paddingHorizontal: 20 },
  courseHeroStatNum:      { fontSize: 22, fontWeight: '800', color: colors.white },
  courseHeroStatLabel:    { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  courseHeroStatDivider:  { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.3)' },

  // Topic accordion
  topicsHeading: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  topicBlock:    { backgroundColor: colors.surface, borderRadius: 16, overflow: 'hidden', marginBottom: 10, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  topicHeader:   { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  topicAccent:   { width: 4, height: 20, borderRadius: 2 }, // narrow vertical color stripe
  topicTitle:    { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  topicCount:    { fontSize: 12, color: colors.textMuted, marginRight: 4 },
  topicArrow:    { fontSize: 11, color: colors.textMuted },
  lessonList:    { borderTopWidth: 1, borderTopColor: colors.border },
  lessonRow:     { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  lessonRowBorder:  { borderBottomWidth: 1, borderBottomColor: colors.surfaceAlt }, // divider between lessons
  lessonIndex:      { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  lessonIndexText:  { fontSize: 12, fontWeight: '700' },
  lessonRowTitle:   { flex: 1, fontSize: 14, fontWeight: '500', color: colors.text },
  lessonMeta:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  lessonDuration:   { fontSize: 11, color: colors.textMuted },
  startArrow:       { fontSize: 12, fontWeight: '700' },

  // Lesson reader header card
  lessonHeader:    { borderRadius: 20, padding: 22, marginBottom: 20 },
  lessonHeaderTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  durationPill:    { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  durationText:    { fontSize: 12, fontWeight: '600', color: colors.white },
  lessonTitle:     { fontSize: 22, fontWeight: '800', color: colors.white, marginBottom: 4 },
  lessonCourse:    { fontSize: 13, color: 'rgba(255,255,255,0.75)' },

  // Lesson content sections
  contentSection: { marginBottom: 20 },
  sectionHeading: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 10, paddingLeft: 2 },

  // Introduction card with a left cyan border
  introCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, borderLeftWidth: 4, borderLeftColor: colors.secondary },
  introText: { fontSize: 14, color: colors.textSecondary, lineHeight: 22 },

  // Formula box: label + dark code block + optional note
  formulaBox:   { backgroundColor: colors.surface, borderRadius: 14, padding: 16, marginBottom: 10, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  formulaLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 },
  formulaCode:  { backgroundColor: '#1E1B4B', borderRadius: 8, padding: 12, marginBottom: 8 }, // fixed dark indigo bg for formulas
  formulaText:  { fontSize: 14, color: '#A5B4FC', fontFamily: 'monospace', lineHeight: 22 },   // light indigo text for formula code
  formulaNote:  { fontSize: 12, color: colors.textMuted, lineHeight: 18 },

  // Worked example card
  exampleCard:       { backgroundColor: colors.surface, borderRadius: 16, padding: 18, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  exampleProblemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 18 },
  exampleProblemIcon:{ fontSize: 18, marginTop: 2 },
  exampleProblem:    { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 22 },

  // Step list inside the worked example
  stepsContainer: { gap: 14, marginBottom: 18 },
  stepRow:        { flexDirection: 'row', gap: 12 },
  stepNumCircle:  { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 2, flexShrink: 0 },
  stepNumText:    { fontSize: 13, fontWeight: '800' },
  stepBody:       { flex: 1 },
  stepAction:     { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: 6 },
  stepMathBox:    { backgroundColor: '#1E1B4B', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 6 }, // fixed dark bg for math
  stepMath:       { fontSize: 13, color: '#A5B4FC', fontFamily: 'monospace', lineHeight: 20 },
  stepExplanation:{ fontSize: 12, color: colors.textSecondary, lineHeight: 18 },

  // Green answer banner at the end of the worked example
  answerBanner:      { backgroundColor: colors.successBg, borderRadius: 10, padding: 14, borderLeftWidth: 4, borderLeftColor: colors.success },
  answerBannerLabel: { fontSize: 10, fontWeight: '700', color: colors.successFg, letterSpacing: 1.2, marginBottom: 4 },
  answerBannerText:  { fontSize: 18, fontWeight: '800', color: colors.successFg },

  // Key concepts bullet list
  conceptsCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 16, gap: 10 },
  conceptRow:   { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  conceptDot:   { width: 8, height: 8, borderRadius: 4, marginTop: 5, flexShrink: 0 }, // colored bullet dot
  conceptText:  { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 20 },

  // Amber tip card at the bottom of each lesson
  tipCard:  { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.warningBg, borderRadius: 14, padding: 16, gap: 12, borderLeftWidth: 4, borderLeftColor: colors.accent, marginBottom: 8 },
  tipIcon:  { fontSize: 20, marginTop: 2 },
  tipBody:  { flex: 1 },
  tipLabel: { fontSize: 12, fontWeight: '700', color: colors.warningFg, marginBottom: 4 },
  tipText:  { fontSize: 13, color: colors.warningFg, lineHeight: 20 },
});
