import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getUserProfile, saveUserProfile } from '../services/studentService';
import { getFirebaseErrorMessage } from '../utils/firebaseHelpers';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { formatDate } from '../utils/formatDate';
import { getLoginProvider } from '../services/authService';

export default function ProfilePage() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [form, setForm] = useState({ displayName: '', bio: '', photoURL: '' });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const profile = await getUserProfile(user.uid);
        const photo = profile?.photoURL || user.photoURL || '';
        setForm({
          displayName: profile?.displayName || user.displayName || '',
          bio: profile?.bio || '',
          photoURL: photo,
        });
        setPreview(photo);
      } catch (err) {
        console.error('[Profile] Load error:', err);
        toast.error(getFirebaseErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be smaller than 5MB');
      return;
    }
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setUploadProgress(0);

    try {
      await saveUserProfile(user, form, imageFile, setUploadProgress);
      toast.success('Profile updated successfully!');
      setImageFile(null);
    } catch (err) {
      console.error('[Profile] Save error:', err);
      toast.error(getFirebaseErrorMessage(err));
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const isUploading = saving && uploadProgress > 0 && uploadProgress < 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold mb-1">My Profile</h1>
        <p className="text-[var(--text-muted)]">Update your personal details and profile photo.</p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="glass rounded-2xl p-6 space-y-6"
      >
        <div className="flex flex-col items-center gap-3">
          {preview ? (
            <img
              src={preview}
              alt="Profile"
              className="h-28 w-28 rounded-full object-cover ring-4 ring-purple-500/40"
            />
          ) : (
            <div className="h-28 w-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold">
              {user?.email?.[0]?.toUpperCase()}
            </div>
          )}
          <label className={`cursor-pointer text-sm text-blue-400 hover:text-blue-300 font-medium ${saving ? 'opacity-50 pointer-events-none' : ''}`}>
            Change Profile Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
              disabled={saving}
            />
          </label>
          {isUploading && (
            <div className="w-full max-w-xs">
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-xs text-center text-[var(--text-muted)] mt-1">
                Uploading… {uploadProgress}%
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="form-label">Display Name</label>
          <input
            value={form.displayName}
            onChange={(e) => setForm((p) => ({ ...p, displayName: e.target.value }))}
            disabled={saving}
            className="form-input"
            placeholder="Your display name"
          />
        </div>

        <div>
          <label className="form-label">Email (read-only)</label>
          <input value={user?.email || ''} disabled className="form-input opacity-60 cursor-not-allowed" />
        </div>

        <div>
          <label className="form-label">Bio</label>
          <textarea
            value={form.bio}
            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
            rows={4}
            disabled={saving}
            className="form-input resize-none"
            placeholder="Write a short bio about yourself..."
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div className="glass rounded-xl p-3">
            <p className="text-xs text-[var(--text-muted)]">UID</p>
            <p className="font-mono text-xs truncate">{user?.uid}</p>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-xs text-[var(--text-muted)]">Provider</p>
            <p className="font-medium">{getLoginProvider(user)}</p>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-xs text-[var(--text-muted)]">Last Login</p>
            <p className="font-medium">{formatDate(user?.metadata?.lastSignInTime)}</p>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-xs text-[var(--text-muted)]">Member Since</p>
            <p className="font-medium">{formatDate(user?.metadata?.creationTime)}</p>
          </div>
        </div>

        <Button type="submit" loading={saving} disabled={saving} className="w-full">
          {isUploading ? `Uploading ${uploadProgress}%` : 'Save Profile Changes'}
        </Button>
      </motion.form>
    </div>
  );
}
