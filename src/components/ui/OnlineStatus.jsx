import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export default function OnlineStatus() {
  const isOnline = useOnlineStatus();

  return (
    <div
      className={`flex items-center gap-2 text-xs font-medium px-2 py-1 rounded-full ${
        isOnline
          ? 'bg-emerald-500/10 text-emerald-400'
          : 'bg-amber-500/10 text-amber-400'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
        }`}
      />
      {isOnline ? 'Online' : 'Offline'}
    </div>
  );
}
