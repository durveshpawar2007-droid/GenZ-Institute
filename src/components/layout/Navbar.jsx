import { FiMenu } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import OnlineStatus from '../ui/OnlineStatus';

export default function Navbar({ onMenuClick, title }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 glass border-b border-white/10 px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Open menu"
          >
            <FiMenu className="text-xl" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-bold">{title}</h1>
            <p className="text-xs text-[var(--text-muted)] hidden sm:block">
              {user?.email}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <OnlineStatus />
          </div>
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profile"
              className="h-9 w-9 rounded-full ring-2 ring-purple-500/50 object-cover"
            />
          ) : (
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
