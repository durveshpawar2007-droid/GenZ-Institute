import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import { auth, googleProvider } from '../../firebase';
import { useToast } from '../../context/ToastContext';
import Button from '../ui/Button';

/**
 * Google sign-in — signInWithPopup ONLY (never redirect).
 */
export default function GoogleButton() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    if (!auth) {
      console.error('Google Login Error: auth is undefined');
      toast.error('Firebase Auth is not initialized');
      return;
    }

    if (!googleProvider) {
      console.error('Google Login Error: googleProvider is undefined');
      toast.error('Google provider is not initialized');
      return;
    }

    try {
      setLoading(true);

      console.log('[Firebase:Auth] signInWithPopup called with:', {
        auth: !!auth,
        providerId: googleProvider.providerId,
      });

      const result = await signInWithPopup(auth, googleProvider);

      console.log('Google Login Success:');
      console.log(result.user);

      toast.success('Welcome to GenZ Institute!');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Google Login Error:');
      console.error(error);

      if (error?.code !== 'auth/popup-closed-by-user') {
        toast.error(error?.message || 'Google sign-in failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="secondary"
      className="w-full"
      onClick={handleGoogleLogin}
      loading={loading}
      disabled={loading}
    >
      <FcGoogle className="text-xl" />
      Continue with Google
    </Button>
  );
}
