import { motion } from 'framer-motion';
import { formatDate } from '../../utils/formatDate';
import { getLoginProvider } from '../../services/authService';

export default function UserProfileCard({ user, profileImage }) {
  const provider = getLoginProvider(user);
  const photo = profileImage || user?.photoURL;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {photo ? (
          <img
            src={photo}
            alt="Profile"
            className="h-24 w-24 rounded-full object-cover ring-4 ring-purple-500/40"
          />
        ) : (
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold">
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
        )}

        <div className="flex-1 text-center sm:text-left space-y-3">
          <div>
            <h2 className="text-xl font-bold">{user?.displayName || 'GenZ Student'}</h2>
            <p className="text-[var(--text-muted)]">{user?.email}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <InfoItem label="Firebase UID" value={user?.uid} mono />
            <InfoItem label="Login Provider" value={provider} />
            <InfoItem label="Last Login" value={formatDate(user?.metadata?.lastSignInTime)} />
            <InfoItem label="Account Created" value={formatDate(user?.metadata?.creationTime)} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InfoItem({ label, value, mono }) {
  return (
    <div className="glass rounded-xl px-3 py-2">
      <p className="text-xs text-[var(--text-muted)] mb-0.5">{label}</p>
      <p className={`font-medium truncate ${mono ? 'font-mono text-xs' : ''}`} title={value}>
        {value || '—'}
      </p>
    </div>
  );
}
