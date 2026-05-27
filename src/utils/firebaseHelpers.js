const DEFAULT_TIMEOUT_MS = 30000;

/**
 * Wraps a promise with a timeout so loading states never hang forever.
 */
export function withTimeout(promise, ms = DEFAULT_TIMEOUT_MS, label = 'Firebase operation') {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error(`${label} timed out after ${ms / 1000}s. Check Firebase rules and network.`));
      }, ms);
    }),
  ]);
}

export function logFirebaseError(context, error) {
  console.error(`[Firebase:${context}]`, {
    code: error?.code,
    message: error?.message,
    error,
  });
}

export function getFirebaseErrorMessage(error) {
  if (!error) return 'Something went wrong';

  const code = error.code || '';
  const map = {
    'permission-denied': 'Permission denied. Update Firestore/Storage security rules in Firebase Console.',
    'unauthenticated': 'You must be logged in to perform this action.',
    'storage/unauthorized': 'Storage upload denied. Check Firebase Storage rules.',
    'storage/canceled': 'Upload was canceled.',
    'failed-precondition': 'Firestore index or configuration issue. See browser console.',
    'auth/popup-blocked': 'Popup blocked. Allow popups for this site.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase Console.',
  };

  if (map[code]) return map[code];
  return error.message || 'Something went wrong';
}
