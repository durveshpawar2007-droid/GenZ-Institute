import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { auth } from '../firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe;

    const setup = async () => {
      try {
        await setPersistence(auth, browserLocalPersistence);
        console.log('[Firebase:Auth] Persistence set to local');
      } catch (err) {
        console.warn('[Firebase:Auth] Persistence already set or failed:', err?.message);
      }

      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          console.log('[Firebase:Auth] User signed in:', firebaseUser.email);
        } else {
          console.log('[Firebase:Auth] No user');
        }
        setUser(firebaseUser);
        setLoading(false);
      });
    };

    setup();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
