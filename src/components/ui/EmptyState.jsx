import { FiUsers } from 'react-icons/fi';

export default function EmptyState({ title, description, action }) {
  return (
    <div className="glass rounded-2xl p-12 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20">
        <FiUsers className="text-3xl text-purple-400" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-[var(--text-muted)] text-sm max-w-md mx-auto mb-6">{description}</p>
      {action}
    </div>
  );
}
