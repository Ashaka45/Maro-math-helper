// QuizScreen.js
// Lets the user browse available quizzes, take a quiz question-by-question,
// and review their results with per-question feedback.
// Best scores are persisted in AsyncStorage so they survive app restarts.

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage'; // local score persistence
import { useFocusEffect } from '@react-navigation/native'; // reload scores each time tab is opened
import { useTheme } from '../theme/ThemeContext';
import { quizzes } from '../data/quizzes'; // static array of quiz definitions
import DifficultyBadge from '../components/DifficultyBadge';

const SCORES_KEY = 'math_helper_quiz_scores'; // AsyncStorage key for the best-scores map
const FILTERS    = ['All', 'Easy', 'Medium', 'Hard']; // difficulty filter options in BrowseView

// Returns a letter grade, color, background, and motivational message for a given percentage score
function gradeInfo(pct) {
  if (pct >= 90) return { grade: 'A+', color: '#16A34A', bg: '#DCFCE7', msg: 'Outstanding!' };
  if (pct >= 80) return { grade: 'A',  color: '#16A34A', bg: '#DCFCE7', msg: 'Excellent work!' };
  if (pct >= 70) return { grade: 'B',  color: '#D97706', bg: '#FEF3C7', msg: 'Good job!' };
  if (pct >= 60) return { grade: 'C',  color: '#D97706', bg: '#FEF3C7', msg: 'Keep practising!' };
  if (pct >= 50) return { grade: 'D',  color: '#DC2626', bg: '#FEE2E2', msg: 'More review needed.' };
  return         { grade: 'F',  color: '#DC2626', bg: '#FEE2E2', msg: "Don't give up — review the material!" };
}

// ─── VIEW: Results ────────────────────────────────────────────────────────────
// Shown after a quiz finishes. Displays the overall score + an expandable per-question review.

function ResultsView({ quiz, answers, onRetry, onBack }) {
  const { colors } = useTheme();
  const styles    = useMemo(() => makeStyles(colors), [colors]);
  const [reviewOpen, setReviewOpen] = useState({}); // tracks which review cards are expanded

  // Count correct answers by comparing each user answer to the correct index
  const correct = answers.filter((a, i) => a === quiz.questions[i].correct).length;
  const pct     = Math.round((correct / quiz.questions.length) * 100); // integer percentage
  const info    = gradeInfo(pct); // grade, color, bg, message for this score

  // Toggles the expanded/collapsed state of an individual review card
  const toggleReview = (idx) =>
    setReviewOpen((p) => ({ ...p, [idx]: !p[idx] }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Coloured hero banner at the top showing the grade, percentage, and message */}
        <View style={[styles.scoreHero, { backgroundColor: quiz.color }]}>
          <Text style={styles.scoreHeroTitle}>Quiz Complete!</Text>
          {/* Grade pill — background and text color come from gradeInfo() */}
          <View style={[styles.scoreBig, { backgroundColor: info.bg }]}>
            <Text style={[styles.scoreGrade, { color: info.color }]}>{info.grade}</Text>
            <Text style={[styles.scorePct,   { color: info.color }]}>{pct}%</Text>
          </View>
          <Text style={styles.scoreMsg}>{info.msg}</Text>
          <Text style={styles.scoreFraction}>{correct} / {quiz.questions.length} correct</Text>
        </View>

        {/* Retry and "All Quizzes" action buttons */}
        <View style={styles.resultsActions}>
          <TouchableOpacity style={[styles.actionBtn, styles.retryBtn]} onPress={onRetry}>
            <Text style={styles.retryBtnText}>↺  Retry Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.backBtn2]} onPress={onBack}>
            <Text style={styles.backBtn2Text}>← All Quizzes</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.reviewTitle}>Answer Review</Text>

        {/* One card per question — green left border for correct, red for wrong */}
        {quiz.questions.map((q, idx) => {
          const userAnswer = answers[idx];
          const isCorrect  = userAnswer === q.correct;
          const open       = !!reviewOpen[idx]; // whether this card is expanded
          return (
            <TouchableOpacity
              key={q.id}
              style={[styles.reviewCard, isCorrect ? styles.reviewCardCorrect : styles.reviewCardWrong]}
              onPress={() => toggleReview(idx)}
              activeOpacity={0.85}
            >
              {/* Card header: ✓/✗ badge, question text (truncated when collapsed), expand arrow */}
              <View style={styles.reviewCardHeader}>
                <View style={[styles.reviewNum, { backgroundColor: isCorrect ? colors.successBg : colors.errorBg }]}>
                  <Text style={[styles.reviewNumText, { color: isCorrect ? colors.successFg : colors.danger }]}>
                    {isCorrect ? '✓' : '✗'}
                  </Text>
                </View>
                <Text style={styles.reviewQuestion} numberOfLines={open ? 0 : 2}>
                  {idx + 1}. {q.question} {/* expand to full text when open */}
                </Text>
                <Text style={styles.reviewArrow}>{open ? '▲' : '▼'}</Text>
              </View>

              {/* Expanded detail — all four answer options with colour-coded correct/wrong highlights */}
              {open && (
                <View style={styles.reviewDetails}>
                  {q.options.map((opt, oi) => {
                    // Determine background, border, and text color for each option
                    let optBg     = colors.surfaceAlt;
                    let optBorder = 'transparent';
                    let optText   = colors.text;
                    if (oi === q.correct) {
                      // Correct answer always highlighted green
                      optBg = colors.successBg; optBorder = colors.successFg; optText = colors.successFg;
                    } else if (oi === userAnswer && !isCorrect) {
                      // User's wrong pick highlighted red
                      optBg = colors.errorBg; optBorder = colors.danger; optText = colors.errorFg;
                    }
                    return (
                      <View key={oi} style={[styles.reviewOption, { backgroundColor: optBg, borderColor: optBorder }]}>
                        <Text style={[styles.reviewOptionLetter, { color: optText }]}>{['A','B','C','D'][oi]}</Text>
                        <Text style={[styles.reviewOptionText,   { color: optText }]}>{opt}</Text>
                        {/* Tag labels shown inline on correct and user-wrong options */}
                        {oi === q.correct           && <Text style={[styles.reviewOptionCorrectTag, { color: colors.successFg }]}>✓ Correct</Text>}
                        {oi === userAnswer && !isCorrect && <Text style={[styles.reviewOptionWrongTag,  { color: colors.danger      }]}>✗ Your answer</Text>}
                      </View>
                    );
                  })}
                  {/* Explanation box — amber tip card explaining why the correct answer is right */}
                  <View style={styles.explanationBox}>
                    <Text style={styles.explanationLabel}>💡 Explanation</Text>
                    <Text style={styles.explanationText}>{q.explanation}</Text>
                  </View>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── VIEW: Quiz Player ────────────────────────────────────────────────────────
// Displays one question at a time with animated progress bar and instant feedback.

function QuizPlayer({ quiz, onFinish, onExit }) {
  const { colors } = useTheme();
  const styles    = useMemo(() => makeStyles(colors), [colors]);
  const [currentIdx, setCurrentIdx] = useState(0);                              // index of the current question
  const [answers, setAnswers]       = useState(Array(quiz.questions.length).fill(null)); // user's answer per question
  const [selected, setSelected]     = useState(null);   // option index the user tapped (null = nothing yet)
  const [revealed, setRevealed]     = useState(false);  // true after the user picks an answer
  const [progressAnim]              = useState(new Animated.Value(0)); // drives the progress bar width

  const question = quiz.questions[currentIdx]; // current question object
  const total    = quiz.questions.length;
  const isLast   = currentIdx === total - 1;   // true on the final question

  // Animate the progress bar forward whenever the question index advances
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue:         (currentIdx + 1) / total, // fraction complete (0→1)
      duration:        300,
      useNativeDriver: false, // width animations require native driver to be false
    }).start();
  }, [currentIdx]);

  // Called when the user taps an answer option — locks in the answer and shows feedback
  const handleSelect = (idx) => {
    if (revealed) return; // prevent changing answer after it's already revealed
    setSelected(idx);
    setRevealed(true);
    const updated = [...answers];
    updated[currentIdx] = idx; // store this answer in the array
    setAnswers(updated);
  };

  // Moves to the next question, or finishes the quiz on the last one
  const handleNext = () => {
    if (isLast) { onFinish(answers); } // pass all answers up to the parent for scoring
    else { setCurrentIdx((i) => i + 1); setSelected(null); setRevealed(false); } // reset state for next question
  };

  // Map the animated 0→1 value to a CSS-style percentage string for the fill bar width
  const progressWidth = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top bar: exit button, animated progress track, and "Q/Total" counter */}
      <View style={styles.quizTopBar}>
        <TouchableOpacity onPress={onExit} style={styles.exitBtn}>
          <Text style={styles.exitBtnText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.quizProgressTrack}>
          {/* Animated fill — width goes from 0% to 100% as questions progress */}
          <Animated.View style={[styles.quizProgressFill, { width: progressWidth, backgroundColor: quiz.color }]} />
        </View>
        <Text style={styles.quizCounter}>{currentIdx + 1}/{total}</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Topic pill using the quiz's accent color */}
        <View style={[styles.quizTopicPill, { backgroundColor: quiz.color + '20' }]}>
          <Text style={[styles.quizTopicText, { color: quiz.color }]}>{quiz.topic}</Text>
        </View>

        {/* The question text */}
        <Text style={styles.questionText}>{question.question}</Text>

        {/* Answer option buttons — each shows feedback after an answer is revealed */}
        <View style={styles.optionsContainer}>
          {question.options.map((opt, idx) => {
            // Default appearance (before any answer)
            let bg        = colors.surface;
            let border    = colors.border;
            let textColor = colors.text;
            let suffix    = null;

            if (revealed) {
              // After answering: green for correct, red for the user's wrong pick
              if (idx === question.correct) {
                bg = colors.successBg; border = colors.successFg; textColor = colors.successFg;
                suffix = <Text style={[styles.optTagCorrect, { color: colors.successFg }]}>✓ Correct</Text>;
              } else if (idx === selected) {
                bg = colors.errorBg; border = colors.danger; textColor = colors.errorFg;
                suffix = <Text style={[styles.optTagWrong, { color: colors.danger }]}>✗</Text>;
              }
            } else if (idx === selected) {
              // Highlight selected option with quiz color before revealing
              border = quiz.color; bg = quiz.color + '12';
            }

            return (
              <TouchableOpacity
                key={idx}
                style={[styles.optionBtn, { backgroundColor: bg, borderColor: border }]}
                onPress={() => handleSelect(idx)}
                disabled={revealed} // lock all options once an answer is shown
                activeOpacity={0.8}
              >
                {/* Letter badge (A/B/C/D) — background changes to signal correct/wrong */}
                <View style={[styles.optionLetterBox, {
                  backgroundColor: revealed && idx === question.correct ? colors.success
                                 : revealed && idx === selected         ? colors.danger
                                 : colors.surfaceAlt
                }]}>
                  <Text style={[styles.optionLetter, {
                    color: revealed && (idx === question.correct || idx === selected) ? colors.white : colors.textMuted
                  }]}>
                    {['A','B','C','D'][idx]}
                  </Text>
                </View>
                <Text style={[styles.optionText, { color: textColor }]}>{opt}</Text>
                {suffix} {/* ✓ Correct or ✗ tag appended after reveal */}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Feedback box — green for correct, amber for wrong — shows the explanation */}
        {revealed && (
          <View style={[styles.feedbackBox, selected === question.correct ? styles.feedbackCorrect : styles.feedbackWrong]}>
            <Text style={styles.feedbackTitle}>{selected === question.correct ? '🎉 Correct!' : '📖 Not quite'}</Text>
            <Text style={styles.feedbackText}>{question.explanation}</Text>
          </View>
        )}

        {/* Next / Finish button — only appears after an answer has been revealed */}
        {revealed && (
          <TouchableOpacity style={[styles.nextBtn, { backgroundColor: quiz.color }]} onPress={handleNext}>
            <Text style={styles.nextBtnText}>{isLast ? 'See Results →' : 'Next Question →'}</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── VIEW: Browse ─────────────────────────────────────────────────────────────
// Lists all available quizzes with stats bar, difficulty filter, and best-score pills.

function BrowseView({ scores, onStart }) {
  const { colors } = useTheme();
  const styles    = useMemo(() => makeStyles(colors), [colors]);
  const [activeFilter, setActiveFilter] = useState('All'); // currently selected difficulty filter

  // Filter the quizzes list by the active difficulty (or show all)
  const filtered = quizzes.filter((q) => activeFilter === 'All' || q.difficulty === activeFilter);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.browseHeader}>
          <Text style={styles.browseTitle}>Quiz</Text>
          <Text style={styles.browseSubtitle}>Test your knowledge across all topics</Text>
        </View>

        {/* Stats bar — four quick-glance numbers across the top */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{quizzes.length}</Text>
            <Text style={styles.statLabel}>Quizzes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            {/* Total question count summed across all quizzes */}
            <Text style={styles.statNum}>{quizzes.reduce((s, q) => s + q.questions.length, 0)}</Text>
            <Text style={styles.statLabel}>Questions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{Object.keys(scores).length}</Text> {/* quizzes with a saved score */}
            <Text style={styles.statLabel}>Attempted</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            {/* Average best score across all attempted quizzes — '—' if none yet */}
            <Text style={styles.statNum}>
              {Object.keys(scores).length > 0
                ? Math.round(Object.values(scores).reduce((s, v) => s + v, 0) / Object.keys(scores).length) + '%'
                : '—'}
            </Text>
            <Text style={styles.statLabel}>Avg Score</Text>
          </View>
        </View>

        {/* Difficulty filter tabs */}
        <View style={styles.filterRow}>
          {FILTERS.map((f) => (
            <TouchableOpacity key={f} style={[styles.filterTab, activeFilter === f && styles.filterTabActive]} onPress={() => setActiveFilter(f)}>
              <Text style={[styles.filterTabText, activeFilter === f && styles.filterTabTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quiz cards — one per filtered quiz */}
        {filtered.map((quiz) => {
          const score = scores[quiz.id];             // best score for this quiz (undefined if not attempted)
          const info  = score != null ? gradeInfo(score) : null; // grade info for the score pill
          return (
            <TouchableOpacity key={quiz.id} style={styles.quizCard} onPress={() => onStart(quiz)} activeOpacity={0.88}>
              {/* Icon background uses the quiz's accent color at low opacity */}
              <View style={[styles.quizIconBg, { backgroundColor: quiz.color + '18' }]}>
                <Text style={styles.quizIconText}>{quiz.icon}</Text>
              </View>
              <View style={styles.quizCardBody}>
                <View style={styles.quizCardRow}>
                  <Text style={styles.quizCardTitle}>{quiz.title}</Text>
                  <DifficultyBadge difficulty={quiz.difficulty} />
                </View>
                <Text style={styles.quizCardDesc} numberOfLines={1}>{quiz.description}</Text>
                <View style={styles.quizCardMeta}>
                  <Text style={styles.quizCardMetaItem}>📝 {quiz.questions.length} questions</Text>
                  <Text style={styles.quizCardMetaItem}>📚 {quiz.topic}</Text>
                  {/* "Best: XX%" pill — only shown if the user has attempted this quiz */}
                  {score != null && (
                    <View style={[styles.scorePill, { backgroundColor: info.bg }]}>
                      <Text style={[styles.scorePillText, { color: info.color }]}>Best: {score}%</Text>
                    </View>
                  )}
                </View>
              </View>
              {/* Play button circle using the quiz's accent color */}
              <View style={[styles.startCircle, { backgroundColor: quiz.color }]}>
                <Text style={styles.startCircleText}>▶</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
// Manages which sub-view ('browse', 'quiz', 'results') is currently active.

export default function QuizScreen() {
  const [view, setView]             = useState('browse');  // current sub-view
  const [activeQuiz, setActiveQuiz] = useState(null);       // the quiz the user is currently playing
  const [finalAnswers, setFinalAnswers] = useState(null);   // user's answers after finishing
  const [scores, setScores]         = useState({});          // { [quizId]: bestPct } map

  // Load saved scores from AsyncStorage every time the Quiz tab is focused
  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(SCORES_KEY).then((raw) => {
        if (raw) setScores(JSON.parse(raw));
      });
    }, [])
  );

  // Saves a new score only if it's better than the previous best for that quiz
  const saveScore = async (quizId, pct) => {
    const updated = { ...scores };
    if (updated[quizId] == null || pct > updated[quizId]) {
      updated[quizId] = pct;           // update in-memory map
      setScores(updated);
      await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(updated)); // persist to storage
    }
  };

  // Transitions from the browse list to the quiz player
  const handleStart = (quiz) => { setActiveQuiz(quiz); setFinalAnswers(null); setView('quiz'); };

  // Called by QuizPlayer when the user answers all questions
  const handleFinish = (answers) => {
    const correct = answers.filter((a, i) => a === activeQuiz.questions[i].correct).length;
    const pct = Math.round((correct / activeQuiz.questions.length) * 100);
    saveScore(activeQuiz.id, pct); // persist best score
    setFinalAnswers(answers);
    setView('results');            // switch to the results view
  };

  // Render the appropriate sub-view based on the current state
  if (view === 'quiz' && activeQuiz) {
    return <QuizPlayer quiz={activeQuiz} onFinish={handleFinish} onExit={() => setView('browse')} />;
  }
  if (view === 'results' && activeQuiz && finalAnswers) {
    return <ResultsView
      quiz={activeQuiz}
      answers={finalAnswers}
      onRetry={() => { setFinalAnswers(null); setView('quiz'); }}    // restart the same quiz
      onBack={() => { setActiveQuiz(null); setView('browse'); }}     // go back to the list
    />;
  }
  return <BrowseView scores={scores} onStart={handleStart} />;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const makeStyles = (colors) => StyleSheet.create({
  safe:   { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, paddingHorizontal: 20 },

  // BrowseView header
  browseHeader:   { paddingTop: 20, marginBottom: 16 },
  browseTitle:    { fontSize: 28, fontWeight: '800', color: colors.text },
  browseSubtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },

  // Stats bar at top of browse list
  statsBar:     { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3 },
  statItem:     { flex: 1, alignItems: 'center' },
  statNum:      { fontSize: 20, fontWeight: '800', color: colors.primary },
  statLabel:    { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  statDivider:  { width: 1, backgroundColor: colors.border },

  // Difficulty filter tab row
  filterRow:          { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filterTab:          { flex: 1, paddingVertical: 10, borderRadius: 12, backgroundColor: colors.surface, alignItems: 'center', borderWidth: 1.5, borderColor: colors.border },
  filterTabActive:    { backgroundColor: colors.primary, borderColor: colors.primary },
  filterTabText:      { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  filterTabTextActive:{ color: colors.white },

  // Quiz list cards
  quizCard:        { backgroundColor: colors.surface, borderRadius: 18, flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 12, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 1, shadowRadius: 8, elevation: 3, gap: 12 },
  quizIconBg:      { width: 54, height: 54, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  quizIconText:    { fontSize: 26 },
  quizCardBody:    { flex: 1 },
  quizCardRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  quizCardTitle:   { fontSize: 14, fontWeight: '700', color: colors.text, flex: 1, marginRight: 8 },
  quizCardDesc:    { fontSize: 11, color: colors.textMuted, marginBottom: 7 },
  quizCardMeta:    { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  quizCardMetaItem:{ fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
  scorePill:       { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  scorePillText:   { fontSize: 11, fontWeight: '700' },
  startCircle:     { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  startCircleText: { color: colors.white, fontSize: 13 },

  // Quiz player top bar
  quizTopBar:          { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 10, gap: 12 },
  exitBtn:             { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  exitBtnText:         { fontSize: 14, color: colors.textMuted, fontWeight: '600' },
  quizProgressTrack:   { flex: 1, height: 8, backgroundColor: colors.border, borderRadius: 99, overflow: 'hidden' },
  quizProgressFill:    { height: 8, borderRadius: 99 }, // width animated inline via Animated.View
  quizCounter:         { fontSize: 12, fontWeight: '700', color: colors.textMuted, minWidth: 32, textAlign: 'right' },

  // Question area
  quizTopicPill: { alignSelf: 'flex-start', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, marginTop: 16, marginBottom: 14 },
  quizTopicText: { fontSize: 12, fontWeight: '700' },
  questionText:  { fontSize: 20, fontWeight: '700', color: colors.text, lineHeight: 30, marginBottom: 24 },

  // Answer option buttons
  optionsContainer: { gap: 10, marginBottom: 16 },
  optionBtn:        { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 2, gap: 12 },
  optionLetterBox:  { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  optionLetter:     { fontSize: 13, fontWeight: '800' },
  optionText:       { flex: 1, fontSize: 14, fontWeight: '500', lineHeight: 20 },
  optTagCorrect:    { fontSize: 11, fontWeight: '700' },
  optTagWrong:      { fontSize: 11, fontWeight: '700' },

  // Feedback box shown below options after answering
  feedbackBox:     { borderRadius: 14, padding: 16, marginBottom: 16, borderLeftWidth: 4 },
  feedbackCorrect: { backgroundColor: colors.successBg, borderLeftColor: colors.success }, // green for correct
  feedbackWrong:   { backgroundColor: colors.warningBg, borderLeftColor: colors.warning }, // amber for wrong
  feedbackTitle:   { fontSize: 14, fontWeight: '800', color: colors.text, marginBottom: 6 },
  feedbackText:    { fontSize: 13, color: colors.textSecondary, lineHeight: 20 },

  // "Next" / "See Results" button
  nextBtn:     { borderRadius: 16, padding: 17, alignItems: 'center', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 6 },
  nextBtnText: { color: colors.white, fontSize: 16, fontWeight: '700' },

  // Results screen hero banner
  scoreHero:      { borderRadius: 20, padding: 24, alignItems: 'center', marginTop: 16, marginBottom: 20 },
  scoreHeroTitle: { fontSize: 20, fontWeight: '800', color: colors.white, marginBottom: 16 },
  scoreBig:       { borderRadius: 20, paddingHorizontal: 28, paddingVertical: 16, alignItems: 'center', marginBottom: 14 },
  scoreGrade:     { fontSize: 44, fontWeight: '900' },
  scorePct:       { fontSize: 22, fontWeight: '700', marginTop: 2 },
  scoreMsg:       { fontSize: 16, fontWeight: '600', color: colors.white, marginBottom: 6 },
  scoreFraction:  { fontSize: 14, color: 'rgba(255,255,255,0.8)' },

  // "Retry" / "All Quizzes" action buttons row
  resultsActions: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  actionBtn:      { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center' },
  retryBtn:       { backgroundColor: colors.primary },
  retryBtnText:   { color: colors.white, fontSize: 14, fontWeight: '700' },
  backBtn2:       { backgroundColor: colors.surfaceAlt, borderWidth: 1.5, borderColor: colors.border },
  backBtn2Text:   { color: colors.text, fontSize: 14, fontWeight: '700' },

  // Answer review cards
  reviewTitle:           { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  reviewCard:            { backgroundColor: colors.surface, borderRadius: 14, marginBottom: 10, overflow: 'hidden', shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  reviewCardCorrect:     { borderLeftWidth: 4, borderLeftColor: colors.success }, // green stripe for right answers
  reviewCardWrong:       { borderLeftWidth: 4, borderLeftColor: colors.danger },  // red stripe for wrong answers
  reviewCardHeader:      { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  reviewNum:             { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  reviewNumText:         { fontSize: 14, fontWeight: '800' },
  reviewQuestion:        { flex: 1, fontSize: 13, fontWeight: '600', color: colors.text, lineHeight: 19 },
  reviewArrow:           { fontSize: 11, color: colors.textMuted },
  reviewDetails:         { paddingHorizontal: 14, paddingBottom: 14, gap: 8 },
  reviewOption:          { flexDirection: 'row', alignItems: 'center', borderRadius: 10, padding: 10, borderWidth: 1.5, gap: 10 },
  reviewOptionLetter:    { fontSize: 12, fontWeight: '800', minWidth: 16 },
  reviewOptionText:      { flex: 1, fontSize: 13, fontWeight: '500' },
  reviewOptionCorrectTag:{ fontSize: 11, fontWeight: '700' },
  reviewOptionWrongTag:  { fontSize: 11, fontWeight: '700' },

  // Amber explanation box inside the expanded review
  explanationBox:   { backgroundColor: colors.warningBg, borderRadius: 10, padding: 12, borderLeftWidth: 3, borderLeftColor: colors.accent, marginTop: 4 },
  explanationLabel: { fontSize: 12, fontWeight: '700', color: colors.warningFg, marginBottom: 5 },
  explanationText:  { fontSize: 13, color: colors.warningFg, lineHeight: 20 },
});
