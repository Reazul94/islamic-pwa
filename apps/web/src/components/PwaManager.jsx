import React, { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, X } from 'lucide-react';

export default function PwaManager() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        registration.update().catch(() => {});
      }
    },
  });

  useEffect(() => {
    const onFocus = () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistration().then((reg) => reg?.update().catch(() => {}));
      }
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  if (!needRefresh) return null;

  return (
    <div className="fixed top-14 right-4 left-4 sm:left-auto sm:w-96 z-50 bg-slate-900 text-white border border-emerald-500/40 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-3 animate-fade-in">
      <div className="space-y-0.5">
        <h4 className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
          App Update Available
        </h4>
        <p className="text-[11px] text-slate-300">
          A newer version of Noor Al-Hayah is ready to install.
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={() => updateServiceWorker(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
        >
          <RefreshCw size={13} />
          <span>Install</span>
        </button>
        <button
          onClick={() => setNeedRefresh(false)}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
