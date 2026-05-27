import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeToStudents } from '../services/studentService';

/**
 * Real-time students from Firestore onSnapshot — empty until you add data.
 */
export function useStudents() {
  const { user } = useAuth();
  const uid = user?.uid;

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const hasSnapshot = useRef(false);

  useEffect(() => {
    if (!uid) {
      hasSnapshot.current = false;
      return;
    }

    hasSnapshot.current = false;
    // Reset loading when uid changes (subscribing to Firestore)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional reset on uid change
    setLoading(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setError(null);

    const unsubscribe = subscribeToStudents(
      (data) => {
        setStudents(data);
        hasSnapshot.current = true;
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err);
        setStudents([]);
        hasSnapshot.current = true;
        setLoading(false);
      }
    );

    // Safety: never spin forever if snapshot never fires
    const safetyTimer = setTimeout(() => {
      if (!hasSnapshot.current) {
        console.warn('[Firebase:Firestore] Students listener safety timeout');
        setLoading(false);
      }
    }, 15000);

    return () => {
      clearTimeout(safetyTimer);
      unsubscribe();
    };
  }, [uid]);

  return {
    students: uid ? students : [],
    loading: uid ? loading : false,
    error: uid ? error : null,
  };
}
