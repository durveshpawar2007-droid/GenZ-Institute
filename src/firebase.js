import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";

import {
  getStorage
} from "firebase/storage";

// ==========================================
// FIREBASE CONFIG
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyDWmWS5AF8vbnmt8TvHXjWeqHulw3vHYXg",
  authDomain: "genzinstitute-d3f05.firebaseapp.com",
  projectId: "genzinstitute-d3f05",
  storageBucket: "genzinstitute-d3f05.firebasestorage.app",
  messagingSenderId: "177188884122",
  appId: "1:177188884122:web:9ec835b6a02af04f549923"
};

// ==========================================
// INITIALIZE FIREBASE
// ==========================================

const app = initializeApp(firebaseConfig);

// ==========================================
// FIREBASE SERVICES
// ==========================================

export const auth = getAuth(app);

export const db = getFirestore(app);

export const storage = getStorage(app);

// ==========================================
// GOOGLE PROVIDER
// ==========================================

export const googleProvider = new GoogleAuthProvider();

// Account picker in popup (valid custom parameter for Google)
googleProvider.setCustomParameters({
  prompt: "select_account",
});

// ==========================================
// VALIDATION (debug)
// ==========================================

console.log("[Firebase] Initialized:", {
  projectId: firebaseConfig.projectId,
  auth: !!auth,
  authApp: auth?.app?.name,
  googleProvider: googleProvider?.providerId,
  db: !!db,
  storage: !!storage,
});

// ==========================================
// EXPORT APP
// ==========================================

export default app;
