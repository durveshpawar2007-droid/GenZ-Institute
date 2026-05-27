import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import {
  isEmailSignInLink,
  completeEmailLinkSignIn,
  getStoredEmailForSignIn,
} from '../services/authService';
import { getFirebaseErrorMessage } from '../utils/firebaseHelpers';
import LoadingSpinner from '../components/ui/LoadingSpinner';

/**
 * Handles email magic link completion at /finishSignIn
 */
export default function FinishSignInPage() {
  const [status, setStatus] = useState('Completing sign-in...');
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const finish = async () => {
      const href = window.location.href;

      if (!isEmailSignInLink(href)) {
        setStatus('Invalid or expired sign-in link.');
        toast.error('Invalid sign-in link. Request a new one from the login page.');
        return;
      }

      let emailForSignIn = getStoredEmailForSignIn();
      if (!emailForSignIn) {
        emailForSignIn = window.prompt('Please confirm your email for sign-in:');
      }

      if (!emailForSignIn) {
        setStatus('Email required to complete sign-in.');
        toast.error('Email is required to complete sign-in');
        return;
      }

      try {
        setStatus('Verifying your email link...');
        await completeEmailLinkSignIn(emailForSignIn, href);
        toast.success('Welcome to GenZ Institute!');
        navigate('/dashboard', { replace: true });
      } catch (err) {
        console.error(err);
        const msg = getFirebaseErrorMessage(err);
        setStatus(msg);
        toast.error(msg);
      }
    };

    finish();
  }, [navigate, toast]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
      <div className="text-center space-y-4 glass rounded-2xl p-8 max-w-md">
        <LoadingSpinner size="lg" />
        <p className="text-[var(--text-muted)]">{status}</p>
      </div>
    </div>
  );
}
