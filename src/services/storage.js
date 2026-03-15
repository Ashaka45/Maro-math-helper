// storage.js
// Manages the list of problems the user has saved from the Dashboard scan results.
// All data is stored locally on-device using AsyncStorage.

import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_KEY = 'math_helper_saved_problems'; // AsyncStorage key for the saved problems list

/**
 * Load all saved problems, newest first.
 * @returns {Promise<Array>}
 */
// Reads and returns the full list of saved problems; returns an empty array if none exist yet
export async function getSavedProblems() {
  const raw = await AsyncStorage.getItem(SAVED_KEY); // fetch raw JSON string from storage
  return raw ? JSON.parse(raw) : [];                 // parse it or return [] as default
}

/**
 * Save a new scanned result entry.
 * @param {string} imageUri
 * @param {object} analysis  - the object returned by analyzeMathImage()
 * @returns {Promise<object>} the new entry
 */
// Creates a new entry combining the image URI and AI analysis, then prepends it to the list
export async function saveScannedResult(imageUri, analysis) {
  const existing = await getSavedProblems(); // load current list before adding
  const entry = {
    id:       Date.now().toString(),   // unique ID so individual entries can be deleted later
    savedAt:  new Date().toISOString(), // timestamp shown in the Saved screen
    imageUri,                          // path to the original photo (used to display the image)
    analysis,                          // the full AI response object with problems, steps, etc.
  };
  // Prepend the new entry so the list is always newest-first, then persist the updated list
  await AsyncStorage.setItem(SAVED_KEY, JSON.stringify([entry, ...existing]));
  return entry; // return the entry so the caller can update UI state without re-loading storage
}

/**
 * Delete a saved entry by id.
 * @param {string} id
 */
// Removes one entry from the saved list by filtering out the matching ID
export async function deleteSavedProblem(id) {
  const existing = await getSavedProblems();              // load current list
  const updated  = existing.filter((e) => e.id !== id);  // keep everything except the deleted entry
  await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(updated)); // write trimmed list back
}

/**
 * Clear all saved problems.
 */
// Wipes the entire saved list by removing the storage key completely
export async function clearAllSaved() {
  await AsyncStorage.removeItem(SAVED_KEY); // removeItem is cleaner than setting an empty array
}
