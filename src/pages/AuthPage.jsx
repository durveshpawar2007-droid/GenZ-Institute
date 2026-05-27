import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiZap } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { sendLoginLink } from '../services/authService';
import { getFirebaseErrorMessage } from '../utils/firebaseHelpers';
import GoogleButton from '../components/auth/GoogleButton';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [linkSent, setLinkSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleSendLink = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email');
      return;
    }

    setLoading(true);
    try {
      await sendLoginLink(email.trim());
      setLinkSent(true);
      toast.success('Login link sent! Check your Gmail inbox.');
    } catch (err) {
      console.error(err);
      toast.error(getFirebaseErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <div className="text-center space-y-4">
          <LoadingSpinner size="lg" />
          <p className="text-[var(--text-muted)]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-primary)] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md glass rounded-3xl p-8 border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 mb-4 shadow-lg shadow-purple-500/30">
            <FiZap className="text-2xl text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">GenZ Institute</h1>
          <p className="text-[var(--text-muted)] mt-2">Learn. Build. Grow.</p>
        </div>

        {linkSent ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-4"
          >
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <FiMail className="text-3xl text-emerald-400 mx-auto mb-2" />
              <p className="font-medium text-emerald-300">Check your Gmail!</p>
              <p className="text-sm text-[var(--text-muted)] mt-2">
                We sent a login link to <strong>{email}</strong>. Click the link to sign in automatically.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLinkSent(false)}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Use a different email
            </button>
          </motion.div>
        ) : (
          <>
            <form onSubmit={handleSendLink} className="space-y-4 mb-6">
              <div>
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    required
                    disabled={loading}
                    className="form-input pl-10"
                  />
                </div>
              </div>
              <Button type="submit" loading={loading} disabled={loading} className="w-full">
                Send Login Link
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-[var(--glass-bg)] text-[var(--text-muted)]">or</span>
              </div>
            </div>

            <GoogleButton />
          </>
        )}

        <p className="text-xs text-center text-[var(--text-muted)] mt-6">
          Firebase Authentication • Email Magic Link & Google Sign-In
        </p>
      </motion.div>
    </div>
  );
}
