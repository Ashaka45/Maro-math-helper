// AuthScreen.js
// Handles user login and account creation.
// Rendered inside a Modal (from App.js) so it slides over the app without replacing any screen.
// Accepts onDismiss to show a "Maybe later" button when opened as a sheet.

import React, { useState, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { signIn, signUp } from '../services/auth'; // local auth functions

// ─── Field ───────────────────────────────────────────────────────────────────
// Reusable labeled text input with focus highlight, optional password toggle, and error text.
function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, autoCapitalize, error, returnKeyType, onSubmitEditing, inputRef }) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]); // styles change with theme
  const [focused, setFocused] = useState(false);              // tracks whether the input is active
  const [hidden, setHidden]   = useState(secureTextEntry);    // controls password visibility toggle

  return (
    <View style={styles.fieldWrapper}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {/* Border color shifts to primary when focused, red when there's an error */}
      <View style={[styles.fieldRow, focused && styles.fieldRowFocused, error && styles.fieldRowError]}>
        <TextInput
          ref={inputRef}           // allows parent to focus this field programmatically (e.g. on Return)
          style={styles.fieldInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={hidden} // hides characters when true (password fields)
          keyboardType={keyboardType || 'default'}
          autoCapitalize={autoCapitalize || 'sentences'}
          autoCorrect={false}      // disable autocorrect for email/password fields
          returnKeyType={returnKeyType || 'next'}
          onSubmitEditing={onSubmitEditing} // e.g. jumps to next field or submits the form
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {/* Eye/hide toggle button — only rendered for password fields */}
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidden((h) => !h)} style={styles.eyeBtn}>
            <Text style={styles.eyeIcon}>{hidden ? '👁' : '🙈'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {/* Inline error message below the field */}
      {error ? <Text style={styles.fieldError}>{error}</Text> : null}
    </View>
  );
}

// ─── LoginView ────────────────────────────────────────────────────────────────
// Email + password form for existing users. Validates inputs before calling signIn().
function LoginView({ onSuccess, onGoSignUp }) {
  const { colors } = useTheme();
  const styles     = useMemo(() => makeStyles(colors), [colors]);
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [errors, setErrors]         = useState({});      // per-field validation errors
  const [loading, setLoading]       = useState(false);   // true while signIn() is running
  const [globalError, setGlobalError] = useState('');    // error banner for wrong credentials
  const passRef = useRef(null);                          // ref used to jump focus from email → password

  // Returns true if all fields pass validation; populates errors object otherwise
  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Attempts to sign in; passes the session up to App.js via onSuccess on success
  const handleLogin = async () => {
    setGlobalError('');
    if (!validate()) return; // abort if validation fails — errors already shown in UI
    setLoading(true);
    try {
      const session = await signIn({ email, password }); // throws on wrong credentials
      onSuccess(session); // closes the modal and updates AuthContext with the new session
    } catch (err) {
      setGlobalError(err.message); // show the error returned by signIn()
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Text style={styles.formTitle}>Welcome back</Text>
      <Text style={styles.formSubtitle}>Sign in to continue learning</Text>

      {/* Red error banner for incorrect credentials */}
      {globalError ? (
        <View style={styles.globalError}>
          <Text style={styles.globalErrorText}>⚠️  {globalError}</Text>
        </View>
      ) : null}

      {/* Email field — clears its error as the user types */}
      <Field label="Email" value={email} onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: '' })); }} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" error={errors.email} returnKeyType="next" onSubmitEditing={() => passRef.current?.focus()} />
      {/* Password field — pressing Return on keyboard submits the form */}
      <Field label="Password" value={password} onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: '' })); }} placeholder="Your password" secureTextEntry autoCapitalize="none" error={errors.password} returnKeyType="done" onSubmitEditing={handleLogin} inputRef={passRef} />

      {/* Placeholder for a future "forgot password" flow */}
      <TouchableOpacity style={styles.forgotBtn}>
        <Text style={styles.forgotText}>Forgot password?</Text>
      </TouchableOpacity>

      {/* Primary action button — shows spinner while sign-in is in progress */}
      <TouchableOpacity style={[styles.primaryBtn, loading && styles.primaryBtnLoading]} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.primaryBtnText}>Sign In</Text>}
      </TouchableOpacity>

      {/* Link to switch to the sign-up form */}
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Don't have an account? </Text>
        <TouchableOpacity onPress={onGoSignUp}>
          <Text style={styles.switchLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

// ─── SignUpView ───────────────────────────────────────────────────────────────
// Full name + email + password + confirm form for new users. Calls signUp() on submit.
function SignUpView({ onSuccess, onGoLogin }) {
  const { colors } = useTheme();
  const styles     = useMemo(() => makeStyles(colors), [colors]);
  const [name, setName]             = useState('');
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [confirm, setConfirm]       = useState('');
  const [errors, setErrors]         = useState({});
  const [loading, setLoading]       = useState(false);
  const [globalError, setGlobalError] = useState('');
  // Refs for programmatic focus — pressing Return on one field moves to the next
  const emailRef   = useRef(null);
  const passRef    = useRef(null);
  const confirmRef = useRef(null);

  // Validates all four fields and returns true only when everything is valid
  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Full name is required.';
    else if (name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (!confirm) e.confirm = 'Please confirm your password.';
    else if (confirm !== password) e.confirm = 'Passwords do not match.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Creates the account, then closes the modal by passing the new session to onSuccess
  const handleSignUp = async () => {
    setGlobalError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const session = await signUp({ name, email, password }); // also fires welcome email
      onSuccess(session);
    } catch (err) {
      setGlobalError(err.message); // e.g. "An account with this email already exists."
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Text style={styles.formTitle}>Create account</Text>
      <Text style={styles.formSubtitle}>Start your math learning journey</Text>

      {globalError ? (
        <View style={styles.globalError}>
          <Text style={styles.globalErrorText}>⚠️  {globalError}</Text>
        </View>
      ) : null}

      {/* Four fields chained with refs so the Return key moves focus forward through them */}
      <Field label="Full Name"        value={name}     onChangeText={(t) => { setName(t);     setErrors((e) => ({ ...e, name:    '' })); }} placeholder="Jane Smith"              autoCapitalize="words"  error={errors.name}     returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} />
      <Field label="Email"            value={email}    onChangeText={(t) => { setEmail(t);    setErrors((e) => ({ ...e, email:   '' })); }} placeholder="you@example.com"         keyboardType="email-address" autoCapitalize="none" error={errors.email}    returnKeyType="next" onSubmitEditing={() => passRef.current?.focus()}    inputRef={emailRef} />
      <Field label="Password"         value={password} onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password:'' })); }} placeholder="At least 6 characters"   secureTextEntry autoCapitalize="none" error={errors.password} returnKeyType="next" onSubmitEditing={() => confirmRef.current?.focus()} inputRef={passRef} />
      <Field label="Confirm Password" value={confirm}  onChangeText={(t) => { setConfirm(t);  setErrors((e) => ({ ...e, confirm: '' })); }} placeholder="Re-enter your password"  secureTextEntry autoCapitalize="none" error={errors.confirm}  returnKeyType="done" onSubmitEditing={handleSignUp}                         inputRef={confirmRef} />

      <TouchableOpacity style={[styles.primaryBtn, loading && styles.primaryBtnLoading]} onPress={handleSignUp} disabled={loading}>
        {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.primaryBtnText}>Create Account</Text>}
      </TouchableOpacity>

      {/* Link to switch back to the login form */}
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Already have an account? </Text>
        <TouchableOpacity onPress={onGoLogin}>
          <Text style={styles.switchLink}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

// ─── AuthScreen ───────────────────────────────────────────────────────────────
// Root of the auth modal. Switches between LoginView and SignUpView with a fade animation.
export default function AuthScreen({ onAuth, onDismiss }) {
  const { colors } = useTheme();
  const styles     = useMemo(() => makeStyles(colors), [colors]);
  const [mode, setMode]     = useState('login'); // 'login' or 'signup'
  const slideAnim           = useRef(new Animated.Value(0)).current; // drives the fade transition

  // Fades out the form, swaps the mode, then resets opacity to fade back in
  const switchTo = (next) => {
    Animated.timing(slideAnim, { toValue: 1, duration: 150, useNativeDriver: true }).start(() => {
      setMode(next);
      slideAnim.setValue(0); // immediately reset to visible so the new form appears
    });
  };

  // Interpolate the animation value to an opacity range: 1 (visible) → 0 (hidden during swap)
  const opacity = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  return (
    <SafeAreaView style={styles.safe}>
      {/* KeyboardAvoidingView pushes content up when the soft keyboard appears */}
      <KeyboardAvoidingView style={styles.kav} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* "Maybe later" dismiss button — only shown when the screen is opened as a modal */}
          {onDismiss && (
            <TouchableOpacity style={styles.dismissBtn} onPress={onDismiss}>
              <Text style={styles.dismissText}>Maybe later</Text>
            </TouchableOpacity>
          )}

          {/* App logo and name branding area */}
          <View style={styles.brandHeader}>
            <View style={styles.brandLogo}>
              <Text style={styles.brandLogoText}>∑</Text> {/* sigma symbol for math */}
            </View>
            <Text style={styles.brandName}>Maro-Math Helper</Text>
            <Text style={styles.brandTagline}>Your AI-powered math tutor</Text>
          </View>

          {/* Animated card that fades during login ↔ sign-up transitions */}
          <Animated.View style={[styles.card, { opacity }]}>
            {mode === 'login' ? (
              <LoginView  onSuccess={onAuth} onGoSignUp={() => switchTo('signup')} />
            ) : (
              <SignUpView onSuccess={onAuth} onGoLogin={() => switchTo('login')} />
            )}
          </Animated.View>

          {/* Feature highlights strip at the bottom of the modal */}
          <View style={styles.featuresStrip}>
            {['📸 Scan Problems', '🧠 AI Explanations', '📚 Learn & Quiz'].map((f) => (
              <View key={f} style={styles.featureItem}>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe:          { flex: 1, backgroundColor: colors.background },
  kav:           { flex: 1 },                              // KeyboardAvoidingView must be flex:1 to fill the modal
  scroll:        { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },

  // "Maybe later" button top-right of the modal sheet
  dismissBtn:  { alignSelf: 'flex-end', paddingTop: 16, paddingHorizontal: 4 },
  dismissText: { fontSize: 14, color: colors.textMuted, fontWeight: '600' },

  // Logo + name + tagline block
  brandHeader:    { alignItems: 'center', paddingTop: 24, paddingBottom: 32 },
  brandLogo:      { width: 72, height: 72, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 14, shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 10 },
  brandLogoText:  { fontSize: 36, color: colors.white, fontWeight: '800' },
  brandName:      { fontSize: 28, fontWeight: '900', color: colors.text, letterSpacing: -0.5 },
  brandTagline:   { fontSize: 14, color: colors.textMuted, marginTop: 5 },

  // White card that wraps the login or sign-up form
  card: { backgroundColor: colors.surface, borderRadius: 24, padding: 24, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 1, shadowRadius: 24, elevation: 8, marginBottom: 24 },

  formTitle:    { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: 4 },
  formSubtitle: { fontSize: 14, color: colors.textMuted, marginBottom: 22 },

  // Red banner for wrong credentials or duplicate email errors
  globalError:     { backgroundColor: colors.errorBg, borderRadius: 12, padding: 12, marginBottom: 16, borderLeftWidth: 3, borderLeftColor: colors.danger },
  globalErrorText: { fontSize: 13, color: colors.errorFg, fontWeight: '500' },

  // Field sub-components
  fieldWrapper:    { marginBottom: 16 },
  fieldLabel:      { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: 7 },
  fieldRow:        { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surfaceAlt, borderRadius: 14, borderWidth: 1.5, borderColor: colors.border, paddingHorizontal: 16 },
  fieldRowFocused: { borderColor: colors.primary, backgroundColor: colors.surface }, // highlight active field
  fieldRowError:   { borderColor: colors.danger },                                   // red border on validation error
  fieldInput:      { flex: 1, fontSize: 15, color: colors.text, paddingVertical: Platform.OS === 'ios' ? 14 : 12 },
  eyeBtn:          { padding: 4 },
  eyeIcon:         { fontSize: 17 },
  fieldError:      { fontSize: 12, color: colors.danger, marginTop: 5, marginLeft: 2 },

  forgotBtn:  { alignSelf: 'flex-end', marginTop: -6, marginBottom: 20 },
  forgotText: { fontSize: 13, color: colors.primary, fontWeight: '600' },

  // Main submit button
  primaryBtn:        { backgroundColor: colors.primary, borderRadius: 16, padding: 17, alignItems: 'center', marginTop: 4, shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6 },
  primaryBtnLoading: { opacity: 0.75 }, // dim the button while waiting for the API response
  primaryBtnText:    { color: colors.white, fontSize: 16, fontWeight: '700' },

  // "Already have an account?" / "Don't have an account?" switch link
  switchRow:  { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  switchText: { fontSize: 14, color: colors.textMuted },
  switchLink: { fontSize: 14, color: colors.primary, fontWeight: '700' },

  // Three feature highlight pills at the bottom of the modal
  featuresStrip: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  featureItem:   { flex: 1, backgroundColor: colors.surface, borderRadius: 12, paddingVertical: 10, alignItems: 'center', shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 4, elevation: 2 },
  featureText:   { fontSize: 11, fontWeight: '600', color: colors.textSecondary, textAlign: 'center' },
});
