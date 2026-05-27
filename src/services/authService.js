import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
} from 'firebase/auth';
import { auth } from '../firebase';
import { EMAIL_FOR_SIGN_IN_KEY } from '../utils/constants';
import { logFirebaseError, withTimeout, getFirebaseErrorMessage } from '../utils/firebaseHelpers';

// Exact magic-link redirect URL (must match Firebase authorized domain + route)
export const actionCodeSettings = {
  url: 'http://localhost:5173/finishSignIn',
  handleCodeInApp: true,
};

export async function sendLoginLink(email) {
  console.log('[Firebase:Auth] Sending email link to:', email);
  try {
    await withTimeout(
      sendSignInLinkToEmail(auth, email, actionCodeSettings),
      30000,
      'Send login link'
    );
    window.localStorage.setItem(EMAIL_FOR_SIGN_IN_KEY, email);
    console.log('[Firebase:Auth] Email link sent successfully');
  } catch (error) {
    logFirebaseError('sendLoginLink', error);
    throw error;
  }
}

export function isEmailSignInLink(url) {
  return isSignInWithEmailLink(auth, url);
}

export async function completeEmailLinkSignIn(email, url) {
  console.log('[Firebase:Auth] Completing email link sign-in for:', email);
  try {
    const result = await withTimeout(
      signInWithEmailLink(auth, email, url),
      30000,
      'Email link sign-in'
    );
    window.localStorage.removeItem(EMAIL_FOR_SIGN_IN_KEY);
    console.log('[Firebase:Auth] Email link sign-in success:', result.user?.email);
    return result;
  } catch (error) {
    logFirebaseError('completeEmailLinkSignIn', error);
    throw error;
  }
}

export function getStoredEmailForSignIn() {
  return window.localStorage.getItem(EMAIL_FOR_SIGN_IN_KEY);
}

export function getLoginProvider(user) {
  if (!user) return '—';
  const provider = user.providerData?.[0]?.providerId;
  if (provider === 'google.com') return 'Google';
  if (provider === 'password') return 'Email Link';
  return provider || 'Unknown';
}

export function getGoogleSignInErrorMessage(error) {
  switch (error?.code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return null;
    default:
      return getFirebaseErrorMessage(error);
  }
}
