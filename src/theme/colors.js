// colors.js
// Single source of truth for the app's color palette.
// Two exports: `colors` (light mode) and `darkColors` (dark mode).
// ThemeContext.js picks between them based on the user's preference.

// ─── Light mode palette ───────────────────────────────────────────────────────
export const colors = {
  // Brand / interactive
  primary:      '#4F46E5', // indigo — buttons, active tabs, links
  primaryLight: '#818CF8', // lighter indigo — tints and hover states
  primaryDark:  '#3730A3', // darker indigo — pressed states

  secondary:    '#06B6D4', // cyan — secondary accents (concept chips, badges)
  accent:       '#F59E0B', // amber — tips, warnings, XP highlights
  success:      '#10B981', // green — save button, correct answer feedback
  danger:       '#EF4444', // red — errors, delete actions, wrong answers
  warning:      '#F59E0B', // same as accent — warning state color

  // Backgrounds
  background:   '#F8FAFC', // page background (off-white)
  surface:      '#FFFFFF', // card / modal background (pure white)
  surfaceAlt:   '#F1F5F9', // slightly grey surface — input backgrounds, chip backgrounds

  // Borders & dividers
  border:       '#E2E8F0',

  // Text hierarchy
  text:          '#0F172A', // primary text (near-black)
  textSecondary: '#64748B', // supporting text (grey)
  textMuted:     '#94A3B8', // placeholder / caption text

  // Utility
  white:         '#FFFFFF',
  black:         '#000000',

  // Tab bar
  tabBar:        '#FFFFFF',
  tabBarBorder:  '#E2E8F0',

  // Shadow — used in shadowColor props for iOS card shadows
  cardShadow:    'rgba(0,0,0,0.08)',

  // ── Semantic surface tokens ──────────────────────────────────────────────────
  // These are background + foreground pairs used for contextual banners and feedback:
  //   successBg/Fg  → correct answer feedback, summary banner
  //   warningBg/Fg  → tip cards, quiz explanations
  //   errorBg/Fg    → error banners, wrong answer feedback
  //   xpBg          → XP / achievement badge background
  successBg: '#DCFCE7', // light green surface
  successFg: '#166534', // dark green text on successBg
  warningBg: '#FFFBEB', // light amber surface
  warningFg: '#92400E', // dark amber text on warningBg
  errorBg:   '#FEE2E2', // light red surface
  errorFg:   '#991B1B', // dark red text on errorBg
  xpBg:      '#FFF7ED', // light warm-orange for XP/level badges
};

// ─── Dark mode palette ────────────────────────────────────────────────────────
// Mirrors the structure above with adjusted values for comfortable viewing on dark screens.
export const darkColors = {
  primary:      '#818CF8', // lighter indigo so it's still visible on dark backgrounds
  primaryLight: '#A5B4FC',
  primaryDark:  '#6366F1',

  secondary:    '#22D3EE', // brighter cyan for dark mode
  accent:       '#FCD34D', // brighter amber
  success:      '#34D399', // brighter green
  danger:       '#F87171', // softer red (avoids harshness on dark bg)
  warning:      '#FCD34D',

  background:   '#0F172A', // dark navy — main page background
  surface:      '#1E293B', // slightly lighter navy — card background
  surfaceAlt:   '#334155', // medium grey-blue — input backgrounds, chip backgrounds

  border:       '#475569', // visible but subtle dividers

  text:          '#F1F5F9', // near-white primary text
  textSecondary: '#94A3B8', // medium grey secondary text
  textMuted:     '#64748B', // darker muted text (must still pass contrast on dark bg)

  white:         '#FFFFFF',
  black:         '#000000',

  tabBar:        '#1E293B', // same as surface so the tab bar blends with cards
  tabBarBorder:  '#334155',

  cardShadow:    'rgba(0,0,0,0.5)', // stronger shadow needed on dark backgrounds

  // Semantic surface tokens — all shifted to dark equivalents with the same purpose
  successBg: '#052E16', // very dark green surface
  successFg: '#4ADE80', // bright green text readable on dark green bg
  warningBg: '#1C0A00', // very dark amber/brown surface
  warningFg: '#FDE68A', // light yellow text readable on dark amber bg
  errorBg:   '#450A0A', // very dark red surface
  errorFg:   '#FCA5A5', // light pink text readable on dark red bg
  xpBg:      '#1C1309', // very dark warm surface for XP badges
};

// ─── Gradient presets ─────────────────────────────────────────────────────────
// Used with LinearGradient if added in future; not used with current StyleSheet approach.
export const gradients = {
  primary:   ['#4F46E5', '#7C3AED'], // indigo → purple
  secondary: ['#06B6D4', '#0EA5E9'], // cyan → blue
  success:   ['#10B981', '#059669'], // green shades
  warm:      ['#F59E0B', '#EF4444'], // amber → red
};
