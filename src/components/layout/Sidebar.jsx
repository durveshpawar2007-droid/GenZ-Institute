import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiHome,
  FiUser,
  FiLogOut,
  FiX,
  FiMoon,
  FiSun,
} from 'react-icons/fi';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import OnlineStatus from '../ui/OnlineStatus';

const navItems = [
  { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { toggleTheme, isDark } = useTheme();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      onClose?.();
    } catch {
      toast.error('Failed to log out');
    }
  };

  const content = (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold gradient-text">GenZ Institute</h1>
        <p className="text-xs text-[var(--text-muted)] mt-1">Learn. Build. Grow.</p>
        <div className="mt-3">
          <OnlineStatus />
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-white border border-white/10'
                  : 'text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]'
              }`
            }
          >
            <Icon className="text-lg" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)] transition-all"
        >
          {isDark ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
          <span className="font-medium">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
        >
          <FiLogOut className="text-lg" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col glass border-r border-white/10 shrink-0">
        {content}
      </aside>

      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="absolute left-0 top-0 bottom-0 w-64 glass border-r border-white/10 flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10"
              aria-label="Close menu"
            >
              <FiX className="text-xl" />
            </button>
            {content}
          </motion.aside>
        </div>
      )}
    </>
  );
}
