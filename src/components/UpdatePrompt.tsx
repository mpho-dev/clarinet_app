import { useRegisterSW } from 'virtual:pwa-register/react';

export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      if (reg) {
        setNeedRefresh(true);
      }
    },
    onRegisterError(error) {
      console.error('SW registration failed', error);
    },
  });

  if (!needRefresh) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-[100] animate-slide-up max-w-md mx-auto">
      <div className="card-elevated p-4 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-primary-light dark:text-primary-dark">
            New version available
          </p>
          <p className="text-xs text-secondary-light dark:text-secondary-dark mt-0.5">
            Update to get the latest features
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setNeedRefresh(false)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Dismiss
          </button>
          <button
            onClick={() => updateServiceWorker(true)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-accent-light dark:bg-accent-dark text-white hover:opacity-90 transition-all"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
