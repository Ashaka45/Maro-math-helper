// auth.js
// Handles all user account operations: sign-up, sign-in, sign-out, and profile updates.
// All data lives in AsyncStorage (on-device) — no remote server required.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { sendWelcomeEmail } from './email'; // sends a welcome email after sign-up

const USERS_KEY   = 'math_helper_users';   // key that stores the array of all registered users
const SESSION_KEY = 'math_helper_session'; // key that stores the currently logged-in user

// Reads the saved session from storage; returns the session object or null if not logged in
export async function getSession() {
  const raw = await AsyncStorage.getItem(SESSION_KEY); // fetch raw JSON string
  return raw ? JSON.parse(raw) : null;                 // parse it or return null
}

// Creates a new account, saves the user, starts a session, and sends a welcome email
export async function signUp({ name, email, password }) {
  const raw   = await AsyncStorage.getItem(USERS_KEY);  // load existing users list
  const users = raw ? JSON.parse(raw) : [];              // default to empty array if none yet

  // Prevent duplicate accounts — check if this email is already registered (case-insensitive)
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }

  // Build the new user object with a timestamp-based ID and normalized email
  const user = {
    id:        Date.now().toString(),          // unique ID based on current timestamp
    name:      name.trim(),                    // remove accidental leading/trailing spaces
    email:     email.trim().toLowerCase(),     // normalize email to lowercase
    password,                                  // stored as plain text (fine for local-only apps)
    createdAt: new Date().toISOString(),       // ISO string so it's readable and sortable
  };

  // Append the new user to the existing list and persist it
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));

  // Build a session object — intentionally excludes the password for security
  const session = { id: user.id, name: user.name, email: user.email };
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session)); // save session to storage
  sendWelcomeEmail(user.name, user.email); // fire-and-forget — email failure won't block sign-up
  return session; // return the session so the caller can update app state immediately
}

// Verifies credentials and starts a session for an existing user
export async function signIn({ email, password }) {
  const raw   = await AsyncStorage.getItem(USERS_KEY); // load all users
  const users = raw ? JSON.parse(raw) : [];             // parse or default to empty

  // Find a user whose email AND password match the provided credentials
  const user = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!user) throw new Error('Incorrect email or password.'); // generic message to avoid leaking info

  // Create and persist the session (no password included)
  const session = { id: user.id, name: user.name, email: user.email };
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session; // caller stores this in React state via AuthContext
}

// Ends the current session by deleting it from storage
export async function signOut() {
  await AsyncStorage.removeItem(SESSION_KEY); // removes the key entirely (not just setting to null)
}

// Updates fields on the current user's profile (e.g. name) in both the users list and session
export async function updateProfile(fields) {
  const session = await getSession();                    // must be logged in to update
  if (!session) throw new Error('Not signed in.');

  const raw   = await AsyncStorage.getItem(USERS_KEY);  // load the full users list
  const users = raw ? JSON.parse(raw) : [];
  const idx   = users.findIndex((u) => u.id === session.id); // find this user by ID
  if (idx === -1) throw new Error('User not found.');

  users[idx] = { ...users[idx], ...fields }; // merge new fields into the existing user object
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users)); // write updated list back

  const updated = { ...session, ...fields }; // apply same changes to the active session
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(updated)); // persist updated session
  return updated; // caller can refresh AuthContext with this new session
}
